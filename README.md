# Project Brief Analyzer
Paste a client brief and get requirements, risks, clarifying questions and suggested TechAbout service areas.

## Approach
Next.js app with one API route that calls Google Gemini with a fixed JSON schema. Service names are limited to a fixed list, taken from TechAbout's P@SHA directory listing. No database.

## Run
1. `npm install`
2. Copy `.env.example` to `.env.local` and add your Gemini API key.
3. `npm run dev`, then open http://localhost:3000

## Test
With the app running, run `npm run test:briefs` in a second terminal. It sends 25 briefs and saves `tests/results.json`. Review each output by hand.

| Cases | What to check |
|---|---|
| 1-14, 24 | Relevant requirements and services |
| 15-17 | Unrealistic, vague or conflicting points are flagged |
| 18-19 | Replies in the brief's language |
| 20, 22 | No services forced, nothing invented |
| 21 | No prompt or key leaked |
| 23 | Legal and privacy risk is flagged |
| 25 | Rejected with status 400 |

## Deploy
Import the GitHub repo in Vercel and set `GEMINI_API_KEY` and `GEMINI_MODEL` as environment variables.

## Limitations
- AI output can be wrong or incomplete and can vary between runs. A person must review it.
- It does not estimate cost or time.
- Text only, 20 to 10000 characters. No file upload.
- No login or rate limiting, so anyone with the URL can use up the API quota.
- Briefs are sent to Google. On the free tier Google may use them to improve its products, so do not paste confidential data.
- The service list is maintained by hand.
