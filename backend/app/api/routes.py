import logging

from fastapi import APIRouter, HTTPException

from app.core.model import model_manager, AI_PROB_THRESHOLD
from app.schemas.detect import DetectRequest, DetectResponse, HealthResponse

logger = logging.getLogger(__name__)

router = APIRouter()


@router.get("/health", response_model=HealthResponse, tags=["Health"])
async def health():
    """Returns API health and model status."""
    return HealthResponse(
        status="ok",
        model_loaded=model_manager._loaded,
        device=str(model_manager.device),
        threshold=AI_PROB_THRESHOLD,
    )


@router.post("/detect", response_model=DetectResponse, tags=["Detection"])
async def detect(payload: DetectRequest):
    """
    Analyse a text and return whether it was written by a **Human** or **AI**.

    - Supports **English** and **French**.
    - Long texts are automatically chunked (400-token windows, 50-token overlap).
    - Decision threshold on `prob_ai`: **0.0215**
      → very sensitive; flags AI unless the model is highly confident the text is human.
    """
    if not model_manager._loaded:
        raise HTTPException(status_code=503, detail="Model is not loaded yet. Try again in a moment.")

    try:
        result = model_manager.predict(payload.text)
    except Exception as exc:
        logger.exception("Inference error: %s", exc)
        raise HTTPException(status_code=500, detail=f"Inference failed: {exc}") from exc

    return DetectResponse(**result)
