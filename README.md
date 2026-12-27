# CSIR Physical Sciences Academy

A React + TypeScript + Vite frontend and FastAPI backend organized around the attached CSIR-UGC NET Physical Sciences syllabus.

## Current package contents
- Part A Core and Part B Advanced curriculum map for all nine syllabus units.
- Topic-level syllabus browser and search.
- FastAPI curriculum and question endpoints.
- Starter question bank with worked explanations across all nine units.
- Interactive simple harmonic oscillator parameter model and plotted output.
- Formula reference starter, mock-practice entry point, responsive dark/light interface.
- Windows startup/shutdown scripts and Render/Vercel deployment configuration.

## Local setup (Windows)
Requirements: Python 3.11 recommended, Node.js 20+ and npm.

1. Extract the ZIP.
2. Double-click `START_CSIR_ACADEMY.bat`.
3. Frontend: http://localhost:5173
4. Backend API: http://127.0.0.1:8000
5. API documentation: http://127.0.0.1:8000/docs

If the `py -3.11` launcher is unavailable, edit the startup script to use your installed Python version. In separate terminals, the manual commands are:
- `cd backend && python -m pip install -r requirements.txt && python -m uvicorn app.main:app --reload --port 8000`
- `cd frontend && npm install && npm run dev`

## Deployment
### Render
Create a Python web service from this repository:
- Root directory: `backend`
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

### Vercel
Import the repository and set the project root to `frontend`. Add environment variable:
`VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com`
Redeploy after setting the variable.

## API endpoints
- `GET /api/health`
- `GET /api/curriculum`
- `GET /api/curriculum/{unit_id}`
- `GET /api/questions?unit=...&level=...`
- `POST /api/answer`
- `GET /api/simulations/harmonic-oscillator?x0=1&omega=2&phase=0`

## Important scope and academic integrity note
This is a runnable foundation / first implementation, not yet a complete production academy. The supplied PDF is a syllabus outline, not a textbook or a question bank. The included questions and formula cards are starter examples, not official previous-year questions. Full lesson notes, complete derivations, a large verified question bank, secure authentication, persistent PostgreSQL progress tracking, production-grade mock-test engine, and all planned simulations require further development and subject-matter review. Do not label generated practice questions as official past questions.

## Syllabus fidelity
The curriculum JSON preserves the supplied document's Part A / Part B organization. The three dedicated advanced units — Atomic and Molecular Physics, Condensed Matter Physics, and Nuclear and Particle Physics — are listed in Part B, consistent with the uploaded PDF.
