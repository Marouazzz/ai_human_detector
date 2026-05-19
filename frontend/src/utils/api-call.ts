
import { pdfjs } from 'react-pdf';
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();
const API_URL = "http://localhost:8000/api/v1/detect";

export interface DetectResult {
  label: "AI" | "Human";
  confidence: number;
  prob_ai: number;
  prob_human: number;
  n_chunks: number;
  threshold: number;
}

// ─── Core API call ────────────────────────────────────────────────────────────

async function callAPI(text: string): Promise<DetectResult> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail ?? `Server error ${res.status}`);
  }

  return res.json();
}

// ─── PDF text extraction ──────────────────────────────────────────────────────

async function extractTextFromPDF(file: File): Promise<string> {
  // Convert File → ArrayBuffer → Uint8Array for pdf.js
  const arrayBuffer = await file.arrayBuffer();
  const uint8Array = new Uint8Array(arrayBuffer);

  const loadingTask = pdfjsLib.getDocument({ data: uint8Array });
  const pdf = await loadingTask.promise;

  const pageTexts: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    // Join all text items of this page, preserving line breaks
    const pageText = content.items
      .map((item: any) => ("str" in item ? item.str : ""))
      .join(" ")
      .trim();

    if (pageText) pageTexts.push(pageText);
  }

  const fullText = pageTexts.join("\n\n");

  if (!fullText.trim()) {
    throw new Error(
      "No readable text found in this PDF. It may be a scanned image — please paste the text directly."
    );
  }

  return fullText;
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function detectText(text: string): Promise<DetectResult> {
  if (!text.trim()) throw new Error("Text is empty.");
  return callAPI(text);
}

export async function detectFile(file: File): Promise<DetectResult> {
  const ext = file.name.split(".").pop()?.toLowerCase();

  if (ext === "txt") {
    const text = await file.text();
    if (!text.trim()) throw new Error("The TXT file is empty.");
    return callAPI(text);
  }

  if (ext === "pdf") {
    const text = await extractTextFromPDF(file);
    return callAPI(text);
  }

  if (ext === "docx") {
    throw new Error(
      "DOCX support coming soon. Please paste the text directly."
    );
  }

  throw new Error("Unsupported file type. Use TXT or PDF.");
}