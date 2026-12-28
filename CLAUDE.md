# Multi-Agent Workflow

## Architecture
- Pattern: Orchestrator → Worker Agents
- Agents: Frontend (React), Backend (Supabase), Test (Vitest)
- Task Queue: In-memory Map with dependency tracking

## Tech Stack
- Runtime: Node.js 20+ (ESM)
- Language: TypeScript 5.7+
- Build: tsc → dist/

## Coding Conventions
- Functional style preferred, classes for stateful components (Orchestrator, Worker)
- All async functions must have error handling
- Use console.log for orchestration logs, console.error for errors
- File naming: kebab-case.ts

## Agent Rules
- Frontend Agent: React 19 + TypeScript, functional components only
- Backend Agent: Supabase + PostgreSQL, RLS required
- Test Agent: Vitest, coverage > 80%

## Commands
- \`npm run build\` — TypeScript 컴파일
- \`npm start\` — 실행
- \`npm run dev\` — 개발 모드 (watch)
