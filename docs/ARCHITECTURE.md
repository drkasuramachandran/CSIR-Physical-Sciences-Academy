# Architecture

```text
Browser
  |
  v
React + TypeScript + Vite (frontend)
  |  REST / JSON via VITE_API_URL
  v
FastAPI (backend)
  |-- curriculum.json (syllabus source map)
  |-- questions.json (starter reviewed question records)
  |-- simulation endpoints (parameterized numerical models)
  |
  +-- Future: PostgreSQL
      |-- users / profiles
      |-- lesson_progress
      |-- question_attempts
      |-- exams / exam_items / submissions
      |-- bookmarks / revision_queue
```

## Planned expansion boundaries
- Content layer: versioned syllabus-aligned lesson and question data.
- Physics engine: independent numerical models with tests and unit-aware inputs.
- Assessment engine: configurable exam pattern, marking rules, randomization and server-side scoring.
- Identity and persistence: authenticated users and PostgreSQL migrations.
- Analytics: aggregate performance by unit, topic, question type and time.
