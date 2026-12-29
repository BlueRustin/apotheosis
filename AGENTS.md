# Apotheosis • question bank maintenance

Use Node.js 24+ from the repository root. All runtime dependencies are included. Check the user's preferred installation before writing. The live database is local to the machine running server.mjs. An agent on a separate machine should use the Git workflow below.

## Git workflow

1. Read questions/Mathematics/extended.json. Store arrays in questions/<Subject>/<chapter>.json. The top folder supplies subject. Nested folders are supported.
2. Choose a permanent, globally unique id such as math-log-023. Reuse an id only to correct the same question. Match the existing spelling of chapters and topics.
3. Provide chapter, topic, level (Easy, Medium or Hard), prompt, optional formula, steps (array of strings) and answer. Use $...$ for KaTeX and double every backslash in JSON. Split paragraphs within a step with ||. Keep the final answer separate. Use aligned for long derivations. No multiple choice.
4. Solve the problem independently. Check every domain restriction and verify the result numerically if useful. Run node build.mjs. This checks IDs, fields and math rendering, not the correctness of the solution.
5. Commit the JSON and generated dist/bank.js together. Never hand-edit dist/bank.js. On the machine with the live checkout, after pulling changes, run node server.mjs sync. This adds new items and updates unmodified seed questions. If a question has a local override, sync preserves the override and reports a conflict. Deleted files do not delete old database rows. Archive obsolete questions in the app.
6. Keep private questions in private storage. Never commit a database, access token or progress backup. Do not publish without the owner's instruction.

## Direct database workflow

- To inspect, use node server.mjs export snapshot.json with a fresh filename, or GET /api/questions on the running loopback server. The file is a JSON array including subject and all records, even archived ones. Treat exports as private.
- To write, use node server.mjs import batch.json with a UTF-8 JSON array including subject on every item. Pass only changed questions. This is an explicit upsert by id, so inspect existing records first. The entire batch is validated before writes. Progress is separate and survives updates. Import is persistent but does not update Git sources.
- The app checks revisions every ten seconds. It reloads an idle library when safe and otherwise asks the user to reload. If a concurrent edit conflicts, export a backup before reloading. Work with one active editing tab.
- Use APOTHEOSIS_DB to select a database file for tests. Never stress test against the personal database. To test the server workflow use node --test tests/agent.test.mjs.
- The editor uses dollars for math. Its steps field accepts one step per line. Browser-only edits are local overrides. Back up before changing devices or origins.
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
