export type AgentType = 'frontend' | 'backend' | 'test';
export type TaskStatus = 'pending' | 'running' | 'done' | 'failed';

export interface Task {
  id: string;
  type: AgentType;
  description: string;
  dependencies: string[];
  status: TaskStatus;
  result?: string;
  error?: string;
}

export interface AgentResult {
  taskId: string;
  success: boolean;
  output: string;
  filesChanged: string[];
  duration: number;
}

export interface AgentConfig {
  type: AgentType;
  systemPrompt: string;
  maxRetries: number;
  timeout: number;
}

export interface OrchestratorConfig {
  agents: AgentConfig[];
  maxConcurrency: number;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
}
