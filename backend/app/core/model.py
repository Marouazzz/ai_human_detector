"""
Model manager: loads fine-tuned DistilBERT and performs inference.

Threshold strategy:
  - Compute prob_ai = softmax(logits)[class_1]   (class 1 = AI)
  - If prob_ai >= THRESHOLD  →  AI
  - Else                     →  Human

  THRESHOLD = 0.0215  (low threshold → very sensitive to AI detection,
                       model flags AI unless it is highly confident the
                       text is human-written)

Text chunking:
  DistilBERT has a 512-token hard limit. Long texts are split into
  overlapping chunks (400 tokens, overlap 50). Each chunk is scored
  independently; the final prediction is the mean of all chunk probs.
"""

import logging
import os
from pathlib import Path
from typing import List

import numpy as np
import torch
import torch.nn.functional as F
from transformers import AutoModelForSequenceClassification, AutoTokenizer

logger = logging.getLogger(__name__)

# ── Constants ─────────────────────────────────────────────────────────────────

# Path to your ai_detector_model directory.
# Override with MODEL_PATH env variable when deploying.
DEFAULT_MODEL_PATH = Path(__file__).parent.parent.parent / "ai_detector_model"

# Decision threshold on prob(AI)
AI_PROB_THRESHOLD: float = 0.0215   # prob(AI) >= this → "AI"

MAX_TOKENS: int = 400   # tokens per chunk (well under 512 limit)
OVERLAP: int = 50       # overlap between consecutive chunks
STRIDE: int = MAX_TOKENS - OVERLAP


# ── Model Manager ─────────────────────────────────────────────────────────────

class ModelManager:
    """Singleton that owns the tokenizer and model weights."""

    def __init__(self):
        self.tokenizer = None
        self.model = None
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self._loaded = False

    # ── Lifecycle ─────────────────────────────────────────────────────────

    def load(self, model_path: str | None = None):
        if self._loaded:
            logger.info("Model already loaded – skipping.")
            return

        path = Path(model_path or os.getenv("MODEL_PATH", str(DEFAULT_MODEL_PATH)))

        if not path.exists():
            raise FileNotFoundError(
                f"Model directory not found: {path}\n"
                "Set the MODEL_PATH environment variable to point to your "
                "ai_detector_model directory, e.g.:\n"
                "  export MODEL_PATH=/absolute/path/to/ai_detector_model"
            )

        logger.info("Loading tokenizer from %s …", path)
        self.tokenizer = AutoTokenizer.from_pretrained(str(path))

        logger.info("Loading model from %s …", path)
        self.model = AutoModelForSequenceClassification.from_pretrained(str(path))
        self.model.to(self.device)
        self.model.eval()

        self._loaded = True
        logger.info(
            "✅ Model ready on %s  |  AI threshold = %.4f",
            self.device,
            AI_PROB_THRESHOLD,
        )

    def unload(self):
        self.model = None
        self.tokenizer = None
        self._loaded = False
        if torch.cuda.is_available():
            torch.cuda.empty_cache()
        logger.info("Model unloaded.")

    # ── Chunking ──────────────────────────────────────────────────────────

    def _chunk_tokens(self, token_ids: List[int]) -> List[List[int]]:
        """Split long token list into overlapping windows of MAX_TOKENS."""
        if len(token_ids) <= MAX_TOKENS:
            return [token_ids]
        chunks = []
        start = 0
        while start < len(token_ids):
            chunk = token_ids[start : start + MAX_TOKENS]
            if len(chunk) >= 10:
                chunks.append(chunk)
            start += STRIDE
        return chunks

    # ── Inference ─────────────────────────────────────────────────────────

    def predict(self, text: str) -> dict:
        """
        Run inference on `text`.

        Returns
        -------
        dict with keys:
          label       : "AI" | "Human"
          confidence  : float – confidence in the predicted label (0-1)
          prob_ai     : float – mean P(AI)    across all chunks
          prob_human  : float – mean P(Human) across all chunks
          n_chunks    : int   – number of 400-token chunks processed
          threshold   : float – threshold used (AI_PROB_THRESHOLD)
        """
        if not self._loaded:
            raise RuntimeError("Model not loaded. Call load() first.")

        # Tokenise without truncation so we can chunk manually
        token_ids: List[int] = self.tokenizer.encode(
            text,
            add_special_tokens=False,
            truncation=False,
            max_length=None,
        )

        chunks = self._chunk_tokens(token_ids)
        chunk_probs: List[np.ndarray] = []

        with torch.no_grad():
            for chunk in chunks:
                # Decode back to string so the tokenizer can add CLS/SEP
                chunk_text = self.tokenizer.decode(chunk, skip_special_tokens=True)
                encoding = self.tokenizer(
                    chunk_text,
                    truncation=True,
                    max_length=512,
                    padding="max_length",
                    return_tensors="pt",
                )
                input_ids = encoding["input_ids"].to(self.device)
                attention_mask = encoding["attention_mask"].to(self.device)

                with torch.amp.autocast(
                    self.device.type,
                    enabled=(self.device.type == "cuda"),
                ):
                    outputs = self.model(
                        input_ids=input_ids,
                        attention_mask=attention_mask,
                    )

                probs = (
                    F.softmax(outputs.logits, dim=-1).cpu().numpy()[0]
                )  # shape (2,): [prob_human, prob_ai]
                chunk_probs.append(probs)

        # Average probabilities across all chunks
        mean_probs: np.ndarray = np.mean(chunk_probs, axis=0)
        prob_human: float = float(mean_probs[0])
        prob_ai: float = float(mean_probs[1])

        # Apply threshold on prob(AI)
        is_ai: bool = prob_ai >= AI_PROB_THRESHOLD
        label: str = "AI" if is_ai else "Human"
        confidence: float = prob_ai if is_ai else prob_human

        return {
            "label": label,
            "confidence": round(confidence, 6),
            "prob_ai": round(prob_ai, 6),
            "prob_human": round(prob_human, 6),
            "n_chunks": len(chunks),
            "threshold": AI_PROB_THRESHOLD,
        }


# Global singleton
model_manager = ModelManager()
