# 🤖 ASKBuddy

An AI study assistant for NCERT Class 11 and 12 students.

Ask a question from your textbook by typing or speaking, and get a simple answer in text and voice.

## Why ASKBuddy?

Textbook concepts can be hard to understand, and general AI tools may go beyond the syllabus. ASKBuddy answers from NCERT content.

## How it works

1. Enter your textbook's book code, or paste the link from its QR code.
2. ASKBuddy finds the right chapter.
3. Ask your question by text or voice.
4. It searches the chapter and writes a simple answer (this is called RAG).
5. An AI avatar speaks the answer.

## Features

- Text and voice questions
- Spoken answers with an AI avatar
- Answers based on NCERT textbooks
- Science, Commerce and Humanities books (55+ added)
- Sign up and log in

## Tech stack

| Part | Tool |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| Database | MySQL |
| Search (RAG) | ChromaDB, bge-small-en-v1.5 |
| Answer generation | Gemini (Groq as backup) |
| Speech to text | faster-whisper |
| Text to speech | Piper |
| Avatar | Rive |

## Project status

✅ The main pipeline is working: you can ask a question and get an answer.

🤖 Currently working on the avatar.

## Future improvements

- Improve the website design and user experience
- Make answers faster
- Make the avatar more natural and expressive

## Goal

To make learning more engaging, with an avatar that explains NCERT concepts directly to students.

## Team

- [Shravanipilane](https://github.com/Shravanipilane)
- [aishwaryaK2024](https://github.com/aishwaryaK2024)