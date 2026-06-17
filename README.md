# Nestfolio

Nestfolio is an AI career workspace for thoughtful job search. It helps candidates understand their profile, compare roles, tailor application material, track progress, and close skill gaps without becoming a spam-apply bot.

## Product Principle

Nestfolio should help users apply better, not apply blindly. Any feature that sends messages, submits applications, or contacts recruiters must keep the user in control and require explicit approval.

## MVP Scope

The first version focuses on the web app experience:

- Upload or paste resume content.
- Build a structured candidate profile.
- Paste a job description.
- Generate a match score and skill gap analysis.
- Draft tailored resume suggestions.
- Draft a cover letter and recruiter outreach message.
- Track applications locally during early development.

## Pricing Direction

- Starter: occasional users who need limited resume and job matching help.
- Pro: daily job seekers who need tracking, more AI usage, and deeper preparation tools.
- Own It: users who want a downloadable/self-hosted version with local data control and bring-your-own AI keys.

## Architecture

- Frontend: Next.js, React, Tailwind CSS.
- Backend: Python, FastAPI.
- Database: SQLite for the MVP.
- AI: provider adapter layer, starting with free or bring-your-own API options.
- Future desktop/local version: Tauri.

## Development Goals

1. Keep the first implementation simple and usable.
2. Prefer provider adapters over hard-coding one AI vendor.
3. Keep user data portable.
4. Design every automation step around user approval.

