import type { Task, AgentResult, OrchestratorConfig } from './types.js';
import { WorkerAgent } from './worker.js';
import { TaskQueue } from './task-queue.js';

export class Orchestrator {
  private queue: TaskQueue;
  private workers: Map<string, WorkerAgent> = new Map();
  private results: AgentResult[] = [];

  constructor(private config: OrchestratorConfig) {
    this.queue = new TaskQueue();
    for (const agentCfg of config.agents) {
      this.workers.set(agentCfg.type, new WorkerAgent(agentCfg));
    }
  }

  async decompose(userRequest: string): Promise<Task[]> {
    // 사용자 요청을 하위 태스크로 분해
    const tasks: Task[] = [
      { id: 't1', type: 'backend', description: 'DB 스키마 생성', dependencies: [], status: 'pending' },
      { id: 't2', type: 'backend', description: 'API 엔드포인트 구현', dependencies: ['t1'], status: 'pending' },
      { id: 't3', type: 'frontend', description: 'UI 컴포넌트 생성', dependencies: ['t2'], status: 'pending' },
      { id: 't4', type: 'frontend', description: 'CSS 스타일링', dependencies: [], status: 'pending' },
      { id: 't5', type: 'test', description: '통합 테스트 작성', dependencies: ['t2', 't3'], status: 'pending' },
    ];
    tasks.forEach(t => this.queue.add(t));
    console.log(`[Orchestrator] ${tasks.length}개 태스크 분해 완료`);
    return tasks;
  }

  async execute(): Promise<AgentResult[]> {
    while (this.queue.hasPending()) {
      const ready = this.queue.getReady();
      if (ready.length === 0) {
        await new Promise(r => setTimeout(r, 100));
        continue;
      }

      const batch = ready.slice(0, this.config.maxConcurrency);
      console.log(`[Orchestrator] 배치 실행: ${batch.map(t => t.id).join(', ')}`);

      const promises = batch.map(task => this.runWorker(task));
      const settled = await Promise.allSettled(promises);

      settled.forEach((result, i) => {
        const task = batch[i];
        if (result.status === 'fulfilled') {
          task.status = 'done';
          task.result = result.value.output;
          this.results.push(result.value);
        } else {
          task.status = 'failed';
          task.error = String(result.reason);
        }
        this.queue.update(task);
      });
    }

    return this.results;
  }

  private async runWorker(task: Task): Promise<AgentResult> {
    const worker = this.workers.get(task.type);
    if (!worker) throw new Error(`Worker not found: ${task.type}`);
    task.status = 'running';
    this.queue.update(task);
    return worker.execute(task);
  }

  getStatus() {
    return {
      total: this.queue.size(),
      pending: this.queue.countByStatus('pending'),
      running: this.queue.countByStatus('running'),
      done: this.queue.countByStatus('done'),
      failed: this.queue.countByStatus('failed'),
    };
  }
}
