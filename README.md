# Backend Engineering Lab

A hands-on learning repository for developing backend software engineering skills through progressively challenging, practical exercises.

The goal is to understand how backend systems work, not simply to make code run. Each challenge explores a specific engineering concept and applies it to a small, independently testable implementation. The long-term goal is to build a reliable, persistent job scheduling system and apply the concepts to real-world software problems.

## Learning objectives

- Understand the Node.js runtime, event loop, and asynchronous execution.
- Develop proficiency in TypeScript and PostgreSQL.
- Design persistent job queues, background workers, and scheduling systems.
- Understand database transactions, atomicity, and data consistency.
- Handle application failures through retries, idempotency, and recovery mechanisms.
- Develop independent debugging, testing, and technical documentation skills.

## Technology stack

| Technology | Purpose |
| --- | --- |
| Node.js | Backend runtime |
| TypeScript | Type-safe application development |
| PostgreSQL | Persistent data storage |
| pg-boss | PostgreSQL-backed job queues and scheduling |
| Docker | Local infrastructure and reproducible environments |
| Git and GitHub | Version control and progress tracking |

## Challenge roadmap

| # | Challenge | Engineering concept | Status |
| --- | --- | --- | --- |
| 001 | Event loop | Execution order and blocking operations | Practiced |
| 002 | Promises | Asynchronous execution and error propagation | Practiced |
| 003 | Job queues | Producers, consumers, and persistent jobs | Practiced |
| 004 | Recurring jobs | Periodic execution and scheduling | Practiced |
| 005 | [Date-based scheduling](challenges/005-date-based-scheduling/README.md) | Delayed execution and persistence | In progress |
| 006 | Transactional jobs | Atomicity and database consistency | Planned |
| 007 | Retries and failure handling | Recovery and fault tolerance | Planned |
| 008 | Idempotent job processing | Safe repeated execution | Planned |

Statuses reflect learning progress, not necessarily the existence of committed implementations. Planned challenges are subject to change as prerequisites become clearer.

## Challenge structure

Each challenge should have its own directory and README containing:

- **Objective:** the problem and engineering concept being studied.
- **Starter code:** minimal setup with the core implementation left incomplete.
- **Requirements:** behavior the solution must implement.
- **Acceptance criteria:** observable conditions for successful completion.
- **Reflection:** explanations of design decisions, failures, and lessons learned.

## Getting started

Clone this repository using its GitHub clone URL and navigate to the directory for the current challenge.

Follow that challenge's README to install dependencies, configure local infrastructure, and run the application. Challenges may have independent dependencies and environment settings.

Never commit database credentials or `.env` files. Use `.env.example` to document required environment variables.

## Learning workflow

1. Read the challenge and identify the underlying engineering problem.
2. Consult official documentation and attempt an implementation independently.
3. Test normal behavior and failure scenarios.
4. Inspect application logs and database state to verify assumptions.
5. Record design decisions, debugging steps, and lessons learned.
6. Commit the implementation and update the challenge status.

AI assistance may be used for clarification, starter configuration, and code review. The core implementation should be attempted independently before requesting a complete solution.

## Completion standard

A challenge is complete when its acceptance criteria are satisfied, its behavior has been verified, and I can explain how and why the implementation works without relying on generated explanations.

## References

- [Node.js documentation](https://nodejs.org/docs/latest/api/)
- [TypeScript documentation](https://www.typescriptlang.org/docs/)
- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [pg-boss](https://github.com/timgit/pg-boss)
- [Docker documentation](https://docs.docker.com/)

---

This repository documents my ongoing development as a backend software engineer through deliberate practice, experimentation, and reflection.