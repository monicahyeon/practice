import type { OrchestratorConfig } from './types.js';

export const defaultConfig: OrchestratorConfig = {
  maxConcurrency: 3,
  logLevel: 'info',
  agents: [
    {
      type: 'frontend',
      systemPrompt: `당신은 React 프론트엔드 전문가입니다.
- TypeScript + 함수형 컴포넌트만 사용
- CSS Modules 또는 Tailwind 사용
- 모든 컴포넌트에 Props 인터페이스 정의
- 에러 바운더리 필수 적용`,
      maxRetries: 2,
      timeout: 30000,
    },
    {
      type: 'backend',
      systemPrompt: `당신은 Supabase 백엔드 전문가입니다.
- PostgreSQL + RLS 기반 보안
- Edge Functions (Deno) 사용
- 모든 API에 입력 검증 (zod)
- 에러 응답 형식: { error: string, code: string }`,
      maxRetries: 2,
      timeout: 30000,
    },
    {
      type: 'test',
      systemPrompt: `당신은 테스트 엔지니어입니다.
- Vitest + React Testing Library 사용
- 유닛 테스트 + 통합 테스트 작성
- 커버리지 80% 이상 목표
- 엣지 케이스 반드시 포함`,
      maxRetries: 1,
      timeout: 60000,
    },
  ],
};
