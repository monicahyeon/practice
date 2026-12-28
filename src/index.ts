import { Orchestrator } from './orchestrator.js';
import { defaultConfig } from './config.js';

async function main() {
  console.log('=== 멀티에이전트 워크플로우 시작 ===\n');

  const orchestrator = new Orchestrator(defaultConfig);

  // 1. 태스크 분해
  const tasks = await orchestrator.decompose(
    '게시판 CRUD 기능을 만들어줘. 목록, 작성, 수정, 삭제 페이지와 API가 필요해.'
  );
  console.log(`\n분해된 태스크: ${tasks.length}개\n`);

  // 2. 실행
  const results = await orchestrator.execute();

  // 3. 결과 요약
  console.log('\n=== 실행 결과 ===');
  const status = orchestrator.getStatus();
  console.log(`전체: ${status.total} | 완료: ${status.done} | 실패: ${status.failed}`);

  for (const r of results) {
    const icon = r.success ? '✓' : '✗';
    console.log(`  ${icon} [${r.taskId}] ${r.output} (${r.duration}ms)`);
  }
}

main().catch(console.error);
