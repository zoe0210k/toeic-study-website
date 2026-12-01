# TOEIC Study

A web app for TOEIC preparation with spaced-repetition vocabulary review, timed mock exams, and cross-device study progress.

[Open the vocabulary demo](https://toeic750-8x6.pages.dev/#vocab). Start a vocabulary session without signing in.

## What I built

- **Vocabulary review:** Hint-aware scoring and retries for missed words, while preserving earlier review history.
- **Timed practice:** Calculates remaining time from an absolute deadline and validates answers against the available choices.
- **Study progress:** Merges review records from different devices.

## AI-assisted development

I use OpenAI Codex to break features into implementation steps, debug issues, and write regression tests. I review the resulting changes and verify the behavior before release. For the vocabulary review flow, I checked that existing review history was preserved and that review records from different devices could still be merged.

## Code walkthrough

| File | What to look for |
| --- | --- |
| [`vocabulary.js`](src/vocabulary.js) | Review sessions, hint handling, and retries |
| [`exam-core.js`](src/exam-core.js) | Question grouping, answer validation, and timing |
| [`training-core.js`](src/training-core.js) | Practice selection and review groups |
| [`sync-core.js`](src/sync-core.js) | Cross-device progress merging |

This portfolio snapshot contains selected JavaScript modules. Some modules depend on the full application. The private question bank, study materials, account data, and hosting configuration are outside this repository.
