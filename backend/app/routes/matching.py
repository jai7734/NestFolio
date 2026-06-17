from fastapi import APIRouter
from pydantic import BaseModel, Field

router = APIRouter()


class MatchRequest(BaseModel):
    resume_text: str = Field(min_length=20)
    job_description: str = Field(min_length=20)


class MatchResponse(BaseModel):
    score: int
    matched_keywords: list[str]
    missing_keywords: list[str]
    recommendation: str


@router.post("/match", response_model=MatchResponse)
def match_job(request: MatchRequest) -> MatchResponse:
    resume_words = _keywords(request.resume_text)
    job_words = _keywords(request.job_description)

    matched = sorted(resume_words.intersection(job_words))
    missing = sorted(job_words.difference(resume_words))
    score = int((len(matched) / max(len(job_words), 1)) * 100)

    if score >= 70:
        recommendation = "Strong match. Prepare a tailored application."
    elif score >= 40:
        recommendation = "Possible match. Review the missing skills before applying."
    else:
        recommendation = "Weak match. Save it only if the role is strategically important."

    return MatchResponse(
        score=score,
        matched_keywords=matched[:12],
        missing_keywords=missing[:12],
        recommendation=recommendation,
    )


def _keywords(text: str) -> set[str]:
    stop_words = {
        "and",
        "are",
        "for",
        "from",
        "have",
        "with",
        "will",
        "this",
        "that",
        "the",
        "you",
        "your",
    }
    words = {
        word.strip(".,:;()[]{}!?/\\").lower()
        for word in text.split()
        if len(word.strip(".,:;()[]{}!?/\\").lower()) > 2
    }
    return words.difference(stop_words)

