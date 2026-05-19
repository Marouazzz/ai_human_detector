from pydantic import BaseModel, Field


class DetectRequest(BaseModel):
    text: str = Field(
        ...,
        min_length=10,
        max_length=50_000,
        description="Text to analyse (10 – 50 000 characters). Supports EN and FR.",
        examples=["This essay was written by a human student during an exam."],
    )


class DetectResponse(BaseModel):
    label: str = Field(..., description='"AI" or "Human"')
    confidence: float = Field(..., description="Confidence in the predicted label (0–1)")
    prob_ai: float = Field(..., description="Probability the text is AI-generated")
    prob_human: float = Field(..., description="Probability the text is human-written")
    n_chunks: int = Field(..., description="Number of 400-token chunks processed")
    threshold: float = Field(..., description="Decision threshold applied on prob_ai")


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    device: str
    threshold: float
