# TOEIC Study

TOEIC Study is a web app for TOEIC preparation. It brings together spaced-repetition vocabulary review, targeted question practice, and timed mock exams, with study progress that can be synced across devices.

**[Open the TOEIC Study website](https://toeic750-8x6.pages.dev/)** · [Try vocabulary practice without signing in](https://toeic750-8x6.pages.dev/#vocab)

## What you can practice

- **Vocabulary review.** Review words by topic, look up English words or Chinese definitions, and study with example sentences and audio. The review scheduler distinguishes between an independent correct answer and one given after a hint. Missed words return later in the same session, and the session summary reports first-attempt accuracy.
- **Targeted question practice.** Choose unseen questions or revisit mistakes that are due for review. Questions that share a passage stay together, and progress tracks both question coverage and first-attempt accuracy.
- **Timed mock exams.** Work through a timed paper with grouped questions and exam materials. The countdown uses a fixed deadline, and submitted results record incorrect and unanswered questions for review.
- **Cross-device progress.** The app merges changes to study records, including practice attempts, vocabulary cards, notes, and daily task checklists.

## Code walkthrough

| File | What to look for |
| --- | --- |
| [`vocabulary.js`](src/vocabulary.js) | Vocabulary sessions, hint-aware scoring, retries, and first-attempt results |
| [`exam-core.js`](src/exam-core.js) | Question grouping, answer validation, deadline-based timing, and result recording |
| [`training-core.js`](src/training-core.js) | Practice selection, passage grouping, and review scheduling for missed questions |
| [`sync-core.js`](src/sync-core.js) | Three-way merging of local and cloud study progress |

## AI-assisted development

I use OpenAI Codex to break features into implementation steps, debug issues, and write regression tests. I review the resulting changes and verify the behavior before release. For the vocabulary review flow, I checked that existing review history was preserved and that review records from different devices could still be merged.

## Repository scope

This portfolio snapshot contains selected JavaScript modules. Some modules depend on the full application. The private question bank, study materials, account data, and hosting configuration are outside this repository.
