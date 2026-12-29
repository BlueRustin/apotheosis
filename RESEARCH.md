# Apotheosis research boundaries

Locked 29 Dec 2026. These rules decide what may enter the question bank.
Anything outside them is rejected, however good it looks.

## Allowed sources — only these

1. **Ushank Sir slide PDFs** (Class 11 Maths Super One Shot) — the teacher
   source. ALL his Medium/Hard questions enter (owner rule, 29 Dec
   2026 night; completeness over the hard end). Easy questions —
   definition recall, one-line substitution, basic drill — do not
   enter. Sets: proving/hard only. Relations and Functions: no
   easy/MCQ-type questions. Theory-only slides, duplicates and
   deleted topics never enter.
2. **NCERT** Class 11 textbook — exercises and worked examples that pass
   the difficulty filter below.
3. **NCERT Exemplar** Class 11 — same filter.
4. **School PYQs** — DPS, KVS, APS and similar school papers, only when
   the actual paper is verified. Never invent a school, year or shift.

No random websites, blogs, other teachers, coaching material or question
banks. The internet is used only to fetch the primary sources above.

## Difficulty filter

- Medium to Hard only for every source, no super-hard either.
  Ushank layer must be complete at Medium/Hard: no missing
  Medium/Hard slide question, Easy excluded per rule 1.
- Target level is APS / KVS / DPS school-paper level: the hardest
  questions a good school paper actually asks. Not JEE Advanced.
  Think strategically: will a school examiner plausibly set this,
  and does practising it raise the score? If not, it is irrelevant
  and stays out, however impressive it looks.
- No definition recall, no direct one-line substitution, no basic
  drill questions. No shitty questions, no irrelevant questions.
- A question must need a method: proving, multi-step derivation,
  case work, or a non-obvious first move — solvable in roughly
  4-10 minutes by a prepared student.
- Deleted / out-of-syllabus topics never enter, even if a source
  still contains them.

## Solutions — Ushank Sir's method

- Every solution uses the method Ushank Sir teaches for that question
  type, taken from his slides. No internet shortcuts, no alternative
  trick methods, no changed solution route.
- For NCERT / Exemplar / PYQ questions, solve by Ushank Sir's method
  for that type.
- Step-by-step: recognise the method, derive, simplify, verify.
  Domain restrictions, rejected roots and assumptions are stated.
- The maintainer solves every question independently and checks the
  answer before it enters. A source's printed answer is not proof.

## Format

- Chapter-wise files: `questions/Mathematics/<chapter>.json`
  (same pattern for Physics and Chemistry later).
- Stable IDs: `math-<chapter>-001`, never reused for a different
  question, never changed after entry.
- All mathematics in KaTeX `$...$`, steps separated with `||`,
  final answer separate and hidden by default.
- No hints. No formula hint under the question — the student must
  recall the method himself. The `formula` field is not used.
- Every question carries: chapter, topic, level (Medium/Hard),
  method tags, and exact source + reference (book exercise, paper,
  or Ushank slide section). No source, no entry.
- Semantic duplicates are rejected even if numbers differ slightly;
  same-method questions are linked, not duplicated.

## Process

1. Research per chapter from the allowed sources only.
2. Filter by difficulty, syllabus and duplicates; log rejections.
3. Write KaTeX solutions by Ushank Sir's method; verify answers.
4. Independent court check per chapter before entry.
5. Only then push to `main` — the live site redeploys automatically.

Quality over count. The bank grows toward 100+ questions per chapter
only with questions that pass every rule above. No quota filling.

## Physics and Chemistry (owner rule, 29 Dec 2026 night)

Ashu Sir has fewer questions, so NCERT is the main goldmine:
go through it completely and strategically, thinking as teacher
and student — blue boxes, worked Examples, in-text questions,
exercises — selecting the super important, exam-probable ones
smartly, not mechanically everything. All Medium/Hard Ashu
questions enter, Easy excluded. Exemplar Medium/Hard enters.
Important-question research (YouTube important-questions videos,
DPS/KVS/APS UT-2 and annual papers) identifies repeating types;
a question enters only with exact verifiable source+reference,
never invented school/year. Unverifiable important types are
logged as type-gaps, not entered. Same rule both subjects.
