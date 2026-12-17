export const RUNPOD_REST_URL: string;
export function runpodHeaders(key: string, json?: boolean): Record<string, string>;

export type PodParams = { runpodKey: string; podId: string };
type PodAction = (params: PodParams) => Promise<{ id: string; status: string }>;

export function createPodControlHandlers(options?: { fetchImpl?: typeof fetch; requestTimeoutMs?: number }): {
  start: PodAction;
  stop: PodAction;
  status: (params: PodParams) => Promise<{ status: string; ip: string | null; port: number | null }>;
};
