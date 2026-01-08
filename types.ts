export interface MemoryVector {
  id: string;
  source: 'whatsapp' | 'instagram' | 'web' | 'app';
  content: string;
  timestamp: string;
  embeddingId: string;
  confidence: number;
  tags: string[];
}

export interface SystemHealth {
  status: 'optimal' | 'degraded' | 'critical';
  uptime: string;
  vectorCount: number;
  accuracy: number;
  activeWorkers: number;
  errorRate: number;
}

export enum Page {
  DASHBOARD = 'dashboard',
  INGESTION = 'ingestion',
  EXPLORER = 'explorer',
  SETTINGS = 'settings',
}