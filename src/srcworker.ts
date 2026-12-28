import type { Task, AgentResult, AgentConfig } from './types.js';

export class WorkerAgent {
  constructor(private config: AgentConfig) {}

  async execute(task: Task): Promise<AgentResult> {
    const start = Date.now();
    console.log(`[${this.config.type}] 시작: ${task.description}`);

    let lastError: Error | null = null;

    for (let attempt = 0; attempt <= this.config.maxRetries; attempt++) {
      try {
        const output = await this.runWithTimeout(task, this.config.timeout);
        const duration = Date.now() - start;
        console.log(`[${this.config.type}] 완료: ${task.description} (${duration}ms)`);
        return {
          taskId: task.id,
          success: true,
          output,
          filesChanged: [],
          duration,
        };
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));
        if (attempt < this.config.maxRetries) {
          const delay = Math.pow(2, attempt) * 1000;
          console.log(`[${this.config.type}] 재시도 ${attempt + 1}/${this.config.maxRetries} (${delay}ms 대기)`);
          await new Promise(r => setTimeout(r, delay));
        }
      }
    }

    return {
      taskId: task.id,
      success: false,
      output: `실패: ${lastError?.message}`,
      filesChanged: [],
      duration: Date.now() - start,
    };
  }

  private async runWithTimeout(task: Task, timeout: number): Promise<string> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Timeout')), timeout);

      // 실제 구현에서는 Claude Code Task Tool 호출
      // 여기서는 시뮬레이션
      setTimeout(() => {
        clearTimeout(timer);
        resolve(`[${this.config.type}] ${task.description} 완료`);
      }, Math.random() * 2000 + 500);
    });
  }
}
