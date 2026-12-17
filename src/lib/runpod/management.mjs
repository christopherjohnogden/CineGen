export const RUNPOD_REST_URL = 'https://api.runpod.io/v2';

class PodControlError extends Error {
  constructor(message, code, statusCode = 502) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
  }
}

export function runpodHeaders(key, json = false) {
  const token = typeof key === 'string' ? key.trim() : '';
  if (!token || token.length > 4096 || /[^\x21-\x7e]/.test(token)) {
    throw new PodControlError('A valid RunPod API key is required.', 'INVALID_INPUT', 400);
  }
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
    ...(json ? { 'Content-Type': 'application/json' } : {}),
  };
}

export function createPodControlHandlers({ fetchImpl = fetch, requestTimeoutMs = 15_000 } = {}) {
  async function control(params, operation) {
    const podId = typeof params?.podId === 'string' ? params.podId.trim() : '';
    if (!/^[A-Za-z0-9][A-Za-z0-9_-]{0,255}$/.test(podId)) {
      throw new PodControlError('RunPod pod ID is invalid.', 'INVALID_INPUT', 400);
    }
    const action = operation !== 'status';
    const url = `${RUNPOD_REST_URL}/pods/${podId}${action ? '/action' : ''}`;
    const headers = runpodHeaders(params.runpodKey, action);
    const signal = requestTimeoutMs > 0 ? AbortSignal.timeout(requestTimeoutMs) : undefined;
    let pod;
    try {
      const response = await fetchImpl(url, {
        method: action ? 'POST' : 'GET',
        headers,
        ...(action ? { body: JSON.stringify({ action: operation }) } : {}),
        redirect: 'error',
        signal,
      });
      if (!response.ok) {
        if (response.status === 404) throw new PodControlError('RunPod pod was not found.', 'NOT_FOUND', 404);
        throw new PodControlError(`RunPod pod ${operation} failed (HTTP ${response.status}).`, 'PROVIDER_ERROR');
      }
      pod = await response.json();
    } catch (error) {
      if (error instanceof PodControlError) throw error;
      if (signal?.aborted) throw new PodControlError('RunPod request timed out.', 'PROVIDER_TIMEOUT', 504);
      throw new PodControlError(`Could not read the RunPod ${operation} response.`, 'PROVIDER_UNAVAILABLE');
    }

    // The v2 response includes the pod's environment. Only expose the fields CineGen needs.
    if (pod?.id !== podId || typeof pod.status !== 'string' || !pod.status) {
      throw new PodControlError('RunPod returned an invalid pod response.', 'PROVIDER_BAD_RESPONSE');
    }
    if (action) return { id: pod.id, status: pod.status };

    const ports = pod.runtime?.ports;
    const port = Array.isArray(ports) && ports.find((entry) =>
      entry?.private === 8000 && typeof entry.ip === 'string' && entry.ip
      && Number.isInteger(entry.public) && entry.public > 0 && entry.public <= 65535);
    return { status: pod.status, ip: port ? port.ip : null, port: port ? port.public : null };
  }

  return {
    start: (params) => control(params, 'start'),
    stop: (params) => control(params, 'stop'),
    status: (params) => control(params, 'status'),
  };
}
