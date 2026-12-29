# Apotheosis

Live: https://bluerustin.github.io/apotheosis/

Personal Class XI / JEE Physics, Chemistry and Mathematics question bank. The bank is currently empty while the question pool is researched properly; questions will be added chapter by chapter and this site redeploys automatically on every push to `main`.

## Start on Windows

Extract the entire ZIP to a writable personal folder. Use Node.js 24 or later and double-click Start-Apotheosis.cmd. Keep the terminal open. For a manual start run node server.mjs in this directory and open http://127.0.0.1:4173/#library. Stop with Ctrl+C. The first start creates apotheosis.sqlite here from the questions in `questions/`. No package installation is needed.

For browser-only use, open dist/index.html. The standalone HTML file works the same way. Each browser or file location may have its own storage. To transfer your work use Library → Backup on the original installation, then Library → Import JSON on the destination. A previous Orbit or Apotheosis tab can export its bank too. Plain arrays carry questions only. An Apotheosis Library backup includes archived records, links and status. Import merges matching IDs and can overwrite local changes, so back up first.

## Revision

- In Library select a subject, chapter and topic. On a phone use Browse. Select All questions to reset the collection. Type part of a prompt or question ID to search.
- Index scans a long list. Cards compares problems. Paper puts all matches on one scrollable page with independent reveals. Open a question to practice just that filtered set. The bookmark means Important. The check marks Done and the flag marks Review. Under the practice dock's three dots, Same method links two problems.
- Select several rows for bulk actions, filtered JSON export, printing or a timed exam. With no selection, Print and Exam use all matches. The printed sheet excludes solutions. Use your browser's Save as PDF option for a PDF.
- Exams are for self-study. Responses and deadline survive reloads in the current tab during the attempt. Finish to see the answer key and grade each item manually. Marking Correct sets Done. Review flags it for another session. Closing the tab can lose the attempt. Exam text and grades are not a permanent attempt history.
- In practice use / for search, Space for the next step, A to toggle the answer, arrow keys to navigate and Escape to close the solution.

## Hosting and data

GitHub publishing is separate. GitHub Pages can serve dist for browser-only practice. The included server is single-user, loopback-only and has no account system. Do not expose it publicly. A remote full-stack deployment needs private access control, a Node host and persistent storage. Agent instructions are in AGENTS.md. No remote synchronization service is active.

KaTeX and React Bits notices are in dist. The animation logic is adapted for the offline app.
## Sources and tags

Open Library → Sources & tags to combine one source and one tag with the current filters or find Missing source and Untagged records. Click a visible tag to filter. Use the same panel for independent Library and Practice visibility switches. Practice also has this panel under the three dots. Defaults are visible in Library and hidden in Practice. Focus mode, timed exams and printed sheets hide labels. Hiding is visual only. Labels remain searchable, exportable and editable.

Use New question or Edit → Source & tags. Supply only known information. The source is the book, paper, teacher or worksheet name. Put the page, exercise, shift or question identifier in the reference so all questions from that source remain grouped. Link only to an actual HTTP(S) page without credentials or secret tokens. Never invent an exam year, shift or publisher. Uncertain records can be left blank. Sample labels indicate the included practice bank, not genuine past papers.

Select multiple rows → Tags to add or remove labels together. Prefer short, consistent method tags such as Domain check, Substitution or Telescoping. Do not use a tag to duplicate a chapter, difficulty or progress flag. Suggestions reuse existing tags. Tags ignore case when matching. Duplicate tags, extra whitespace and a leading # are normalized. Use up to 24 tags per record, each no longer than 48 characters.

All five JSON fields below are optional. Include them on source questions or full imports as needed. For label-only database updates, use a UTF-8 JSON array with existing IDs. This is a schema example only. Replace the ID and values with verified details.

~~~json
[
  {
    "id": "math-log-domain-001",
    "source": "Personal worksheet",
    "sourceRef": "Exercise 2, Q4",
    "sourceUrl": "https://example.org/worksheet",
    "tags": ["Domain check", "Substitution"],
    "hideLabels": true
  }
]
~~~

Run node server.mjs labels batch.json in the active installation, using the same APOTHEOSIS_DB as the server. This command edits existing question metadata in a single transaction. Unknown IDs, duplicate IDs, invalid URLs and unrelated fields reject the batch. It preserves question text, answers, omitted fields and progress. A supplied tags array replaces the previous array. Read existing tags first and merge when adding. Use [] to clear tags, an empty string to clear each source field, and false to let global display preferences apply again. Setting hideLabels to true suppresses both labels for this question even if enabled in the display panel.

The labels command does not edit Git or publish anything. For versioned changes, edit the corresponding question JSON and run node build.mjs as usual. Do not use a partial object with the full import command. Full imports replace matching question bodies, so retain existing metadata. Browser backup includes the visibility settings. The question-only export includes labels without the global visibility preferences.
