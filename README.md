# TOEIC Study

**English** · [日本語](README.ja.md) · [简体中文](README.zh-CN.md)

A web app I built for TOEIC Listening & Reading preparation. It brings together short vocabulary sessions, Part 1–7 drills, timed mock exams, and a study dashboard that helps learners decide what to practice next.

**[Open the website](https://toeic750-8x6.pages.dev/)** · [Try vocabulary practice without signing in](https://toeic750-8x6.pages.dev/#vocab)

## Desktop tour

These screenshots show the Chinese interface in a desktop preview of the application. The English, Japanese, and Chinese versions on GitHub describe the project.

### Study dashboard

Daily tasks, the exam countdown, and question coverage in one view.

![Study dashboard](docs/images/overview.jpg)

### Focused practice

Choose a TOEIC part and a question selection strategy, such as unseen questions or mistakes due for review.

![Focused practice](docs/images/practice.jpg)

### Vocabulary setup

Pick a topic, a round of 5, 10, or 20 words, and a mode: spelling recall, sentence completion, or meaning recognition.

![Vocabulary setup](docs/images/vocabulary.jpg)

### Answer feedback

Review the result and, where available, an example, a Chinese translation, and usage notes.

![Answer feedback](docs/images/feedback.jpg)

## How it works

- **Vocabulary**  
  FSRS schedules the next review from the learner’s performance. Hinted answers are tracked separately, missed words return later in the session, and retries preserve the first-attempt accuracy metric.
- **Listening and reading**  
  Questions sharing a passage stay together. Listening drills can use source audio where available, and coverage and first-attempt accuracy help track progress.
- **Mock exams**  
  The timer uses a fixed deadline so remaining time can be recovered after a refresh. The exam validates answers, grades the paper at submission, and records incorrect or unanswered items for review. Source-book mock exams require GitHub sign-in.
- **Study progress**  
  Guest vocabulary practice works with local storage. Signed-in progress can sync attempts, vocabulary cards, notes, and daily tasks across devices.

## Selected code

| Module | Responsibility |
| --- | --- |
| [`vocabulary.js`](src/vocabulary.js) | Session state, hint-aware scoring, and in-session retries |
| [`exam-core.js`](src/exam-core.js) | Question grouping, answer validation, timing, and result recording |
| [`training-core.js`](src/training-core.js) | Practice selection, passage grouping, and mistake review |
| [`sync-core.js`](src/sync-core.js) | Three-way merge of local and cloud progress using the last synced state |

## Development and verification

I use OpenAI Codex to plan implementation, investigate bugs, and write regression tests. I review changes and verify behavior before release. For vocabulary review, I checked that existing history survived the update and that progress from different devices could still be merged.

## Repository scope

This portfolio repository contains selected JavaScript modules, some of which depend on the full application. Private question banks, study materials, account data, and deployment configuration stay outside the repository.
