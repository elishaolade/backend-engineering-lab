# Challenge 005 — Date-Based Job Scheduling

**Status:** In progress

## Objective

Build a terminal application that accepts a message and a future date and time, persists a job in PostgreSQL using pg-boss, and processes it when it becomes eligible for execution.

## Engineering concepts

- Delayed job execution
- Persistent scheduling
- Producer and consumer separation
- Date validation and time zones
- Process lifecycle and recovery

## Prerequisites

- Node.js compatible with the installed pg-boss version
- npm
- A running PostgreSQL database
- Starter files: `app/boss.ts`, `app/scheduler.ts`, and `app/worker.ts`

## Setup

Once the starter files are present, initialize the package if needed:

```bash
npm init -y
npm install pg-boss dotenv
npm install -D typescript tsx @types/node
npm pkg set type=module
npx tsc --init
```

Create a local `.env` file using your own database credentials:

```dotenv
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/change_scheduler
```

Ensure `.env` and `node_modules/` are excluded from Git.

## Requirements

The scheduler must accept a message and a future ISO 8601 date and time, validate both inputs, create a persistent job, display the job ID and scheduled time, and close its connection cleanly.

The worker must run independently, retrieve eligible jobs, print the message and actual execution time, and remain available to process subsequent jobs.

Use a date with an explicit UTC offset or `Z` to avoid ambiguity. Choose a future time relative to when you run the exercise.

## Running the application

In one terminal, start the worker:

```bash
npx tsx app/worker.ts
```

In another terminal, start the scheduler:

```bash
npx tsx app/scheduler.ts
```

## Acceptance criteria

- [ ] Accept a nonempty message and a valid future date and time.
- [ ] Reject invalid dates and dates in the past.
- [ ] Persist the scheduled job in PostgreSQL.
- [ ] Do not execute the job before its scheduled time.
- [ ] Execute the job at or shortly after the scheduled time while the worker is available.
- [ ] Verify that the job persists after the scheduler exits.
- [ ] Stop the worker before another job is due, then restart it after the scheduled time and verify that the overdue job executes.
- [ ] Inspect job data and state directly in PostgreSQL.

## Test scenarios

| Scenario | Expected behavior |
| --- | --- |
| Valid future date | Job is persisted and processed when eligible |
| Invalid date | Input is rejected; no job is created |
| Past date | Input is rejected; no job is created |
| Scheduler exits | Persisted job remains available |
| Worker unavailable when job is due | Job can be processed after the worker restarts, provided it remains eligible |

## Reflection

Answer these questions after completing the implementation:

1. Where is the job stored, and what determines when it becomes eligible?
2. Why can the scheduler exit without losing the job?
3. Why might actual execution occur later than the requested time?
4. How does this differ from using `setTimeout()`?
5. What happens when the worker is unavailable at the scheduled time?
6. How are timestamps with different time zone offsets represented in PostgreSQL?

## References

- [pg-boss documentation and source](https://github.com/timgit/pg-boss)
- [JavaScript Date — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)
- [Node.js readline documentation](https://nodejs.org/api/readline.html)

## Implementation notes

_To be completed after the exercise._