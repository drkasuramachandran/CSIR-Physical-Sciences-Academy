from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pathlib import Path
import json, math, random

BASE = Path(__file__).resolve().parent
curriculum = json.loads((BASE / "curriculum.json").read_text(encoding="utf-8"))
questions = json.loads((BASE / "questions.json").read_text(encoding="utf-8"))

app = FastAPI(title="CSIR Physical Sciences Academy API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=False, allow_methods=["*"], allow_headers=["*"])

@app.get("/")
def root():
    return {"name":"CSIR Physical Sciences Academy API","status":"ok","docs":"/docs"}

@app.get("/api/health")
def health():
    return {"status":"healthy"}

@app.get("/api/curriculum")
def get_curriculum():
    return curriculum

@app.get("/api/curriculum/{unit_id}")
def get_unit(unit_id: str):
    for unit in curriculum:
        if unit["id"] == unit_id:
            return unit
    raise HTTPException(404, "Unit not found")

@app.get("/api/questions")
def get_questions(unit: str | None = None, level: str | None = None):
    result = questions
    if unit:
        result = [q for q in result if q["unit"] == unit]
    if level:
        result = [q for q in result if q["level"].lower() == level.lower()]
    return result

class Submission(BaseModel):
    question_id: str
    answer: str

@app.post("/api/answer")
def check_answer(submission: Submission):
    q = next((q for q in questions if q["id"] == submission.question_id), None)
    if not q:
        raise HTTPException(404, "Question not found")
    correct = submission.answer.strip().lower() == q["answer"].strip().lower()
    return {"correct": correct, "correct_answer": q["answer"], "explanation": q["explanation"]}

@app.get("/api/simulations/harmonic-oscillator")
def oscillator(x0: float = 1.0, omega: float = 2.0, phase: float = 0.0):
    if not (0.01 <= omega <= 20 and -10 <= x0 <= 10):
        raise HTTPException(400, "Parameters out of supported range")
    points = [{"t": round(i*0.05, 2), "x": x0*math.cos(omega*i*0.05 + phase)} for i in range(201)]
    return {"equation":"x(t) = A cos(ωt + φ)", "amplitude":x0, "angular_frequency":omega, "phase":phase, "points":points}
