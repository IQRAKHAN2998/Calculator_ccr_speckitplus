---
id: 0001
title: Simple Calculator Project Constitution
stage: constitution
date: 2025-12-02
surface: agent
model: claude-sonnet-4-5-20250929
feature: Simple Calculator
branch: master
user: user
command: /sp.constitution
labels: ["project-setup", "constitution"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/constitution/0001-simple-calculator-project-constitution.constitution.prompt.md
 - .specify/memory/constitution.md
tests:
null
---

## Prompt

/sp.constitution
You must build a fully working Simple Calculator project for me.
The final project must contain:
- index.html
- style.css
- script.js

Rules:
- Code must be clean and well-structured.
- Use simple HTML layout.
- Use modern CSS styling.
- Use JavaScript for all calculator logic (no library).
- Functionality: +, -, *, /, clear, delete, decimal, continuous calculation.

## Response snapshot

Acknowledged the Simple Calculator project definition and initiated constitution file creation.

## Outcome

- ✅ Impact: Project constitution initiated.
- 🧪 Tests: N/A
- 📁 Files: PHR and constitution.md will be created.
- 🔁 Next prompts: Create project constitution file.
- 🧠 Reflection: Successfully created the initial PHR for the project constitution.

## Evaluation notes (flywheel)

- Failure modes observed: N/A
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
