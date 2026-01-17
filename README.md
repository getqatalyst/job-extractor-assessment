# Job Description Extractor - Developer Assessment

## Overview

Build a simple job extraction system. Given a URL, extract the job description into a standardized format we can use for matching candidates to roles.

**Time:** ~4 hours
**Stack:** Express + TypeScript (backend), Next.js + Tailwind (frontend)

---

## Quick Start

```bash
# 1. Clone the repo
git clone <repo-url>
cd job-extractor

# 2. Set up environment
cp .env.example .env
# The API key will be provided to you separately

# 3. Start everything
docker-compose up --build

# 4. Verify it's running
# Frontend: http://localhost:3000
# Backend:  http://localhost:4000/health
```

**Note:** We provide the Anthropic API key. You'll receive it along with this assessment. If you don't have it, reach out before starting.

---

## The Task

Build a job description extractor that:
1. Takes job posting URLs as input
2. Extracts structured data from the page
3. Displays the results in a useful way

### Product Context

You're building this for a recruiting agency. They need to:
- Quickly compare job requirements across multiple open roles
- Match candidates to jobs based on skills, seniority, and location preferences
- Understand compensation ranges to set candidate expectations
- Track which jobs are remote-friendly vs require relocation

How does this context change what you extract and how you display it?

### What's Provided

- **10 sample job URLs** from different platforms (Lever, LinkedIn, Greenhouse, etc.)
- **A working LLM extraction function** — calls Claude to extract data from HTML
- **Starter code** — Express backend, Next.js frontend, Docker setup

### What You Build

Everything else. **You decide** what to include and what to exclude:
- What data model makes sense
- How to structure the extraction pipeline
- How to present the results
- How to handle edge cases (dead links, timeouts, missing data)

Use whatever tools, libraries, or approaches you normally use. There's no single right answer — we want to see how you think and prioritize.

---

## Ideas to Consider

Here are some directions you might take. You likely can't do all of these — pick what matters most:

**Data Model**
- Define a consistent schema for extracted jobs (title, company, location, salary, requirements, etc.)
- Handle missing fields gracefully (not all postings have salary info)
- Think about what fields matter most for matching candidates to jobs

**User Experience**
- Show extraction status per URL (loading, success, failed)
- Display results in a way that's easy to scan and compare
- Handle errors clearly (dead links, timeouts, blocked pages)

**Code Quality**
- Clean up the starter code where you see room for improvement
- Add proper TypeScript types instead of `any`
- Consider error handling patterns

**Bonus (if you have time)**
- Export extracted data (JSON, CSV)
- Batch extraction with progress indicator
- Comparison view for multiple jobs

**Remember:** We'd rather see a few things done well than many things done poorly. Make deliberate choices about scope.

**Expectation:** You won't finish everything. We expect you to complete ~60-70% of what seems possible. Show us how you prioritize, not how you exhaust yourself.

---

## What We're Evaluating

### Product Engineering
- How did you translate the use case into a data model?
- What trade-offs did you make and why?
- Did you build something usable, not just functional?

### Scoping & Prioritization
- You have ~4 hours. How did you spend that time?
- What did you tackle first? What did you skip?
- Did you go broad (all URLs) or deep (polish a few)?

### Technical Judgment
- Is the code clean, readable, and maintainable?
- How do you handle errors and edge cases?
- Did you notice and improve issues in the existing code?

### Communication
- Did you document your decisions?
- What questions would you ask if this were a real project?

---

## Project Structure

```
job-extractor/
├── backend/
│   ├── src/
│   │   ├── server.ts          # Express app
│   │   ├── routes/
│   │   │   └── extract.ts     # Extraction endpoint (starter)
│   │   ├── lib/
│   │   │   └── llm.ts         # LLM extraction helper
│   │   └── sample-urls.ts     # Job URLs to extract
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   └── page.tsx       # Main page (starter)
│   │   └── lib/
│   │       └── api.ts         # API client helpers
│   └── Dockerfile
│
├── docker-compose.yml
└── .env.example
```

---

## API Reference

### `GET /api/urls`
Returns the list of sample job URLs.

### `POST /api/extract`
Extracts job data from a URL.

```bash
curl -X POST http://localhost:4000/api/extract \
  -H "Content-Type: application/json" \
  -d '{"url": "https://..."}'
```

Response: `{ success: boolean, data?: object, error?: string }`

### Example Output

Here's an example of what well-structured extracted data might look like:

```json
{
  "title": "Senior Product Manager",
  "company": "Acme Corp",
  "location": {
    "city": "San Francisco",
    "state": "CA",
    "remote": "hybrid"
  },
  "compensation": {
    "min": 180000,
    "max": 220000,
    "currency": "USD"
  },
  "experience": {
    "years": "5+",
    "level": "senior"
  },
  "skills": ["Product Strategy", "SQL", "Roadmapping", "Agile"],
  "employmentType": "full-time"
}
```

This is just one approach. You might structure it differently based on what you think matters for matching candidates to jobs.

---

## Sample URLs

We've included URLs from different job platforms:
- Lever, Greenhouse, Ashby (ATS platforms)
- LinkedIn Jobs
- Workday (enterprise ATS)
- Work at a Startup (YC)
- Company career pages

Each platform structures their HTML differently. How you handle this variety is part of the assessment.

**Note:** Job postings expire. Some platforms (like LinkedIn) may require authentication. These are valid edge cases to handle.

---

## FAQ

**Can I modify the LLM extraction function?**
Yes. It's a reasonable starting point, but if you see ways to improve it, go ahead. Just document what you changed and why.

**Do I need to extract all 10 URLs?**
No. Quality over quantity. Show us good judgment about what to prioritize.

**Can I use additional libraries?**
Yes. Use whatever you'd normally use.

**Can I use AI tools (Copilot, Claude, etc.)?**
Yes, as long as it represents your normal workflow.

**What if something is broken or unclear?**
Handle it like you would on a real project. Make reasonable assumptions and document them clearly. We want to see how you think and make decisions when information is incomplete — that's part of the job.

---

## Submission

### Minimum Viable Submission

At minimum, we expect:
- Extraction works for at least 3-5 URLs
- A simple UI that displays extracted data clearly (not just a JSON dump)
- `SUBMISSION.md` explains your reasoning and decisions

Everything beyond this is your call.

### When You're Done

1. **Document your reasoning** in `SUBMISSION.md`:
   - Why did you make the choices you made?
   - What would you ask the product team if you could?
   - What would you do differently with more time?

2. **Push to GitHub**
   - Private repo
   - Invite `jorjani` as a collaborator

3. **Verify it runs:**
   ```bash
   docker-compose down && docker-compose up --build
   ```

4. **Email** with:
   - Repo link
   - Brief summary of your approach

---

## Tips

- **Read the existing code first** — understand what's there before changing it
- **Start simple** — get one URL working end-to-end before scaling up
- **Think about the use case** — we're matching candidates to jobs, so what data matters?
- **Clean up what you touch** — if you see something that could be better, improve it
- **Commit regularly** — we want to see how you work, not just the final result

---

Good luck!
