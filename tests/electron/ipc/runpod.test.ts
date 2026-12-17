// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { registerWorkflowHandlers } from '../../../electron/ipc/workflows';

const handle = vi.hoisted(() => vi.fn());
vi.mock('electron', () => ({ ipcMain: { handle } }));

const params = { runpodKey: 'rp_test_key', podId: 'pod-123' };
const podUrl = 'https://api.runpod.io/v2/pods/pod-123';

function invoke(channel: string, input = params) {
  const handler = handle.mock.calls.find(([name]) => name === channel)![1];
  return handler({}, input);
}

describe('RunPod workflow IPC', () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    handle.mockClear();
    vi.stubGlobal('fetch', fetchMock.mockReset());
    registerWorkflowHandlers();
  });
  afterEach(() => vi.unstubAllGlobals());

  it.each(['start', 'stop'])('authenticates %s only in the header and keeps pod env private', async (action) => {
    const status = action === 'start' ? 'STARTING' : 'EXITED';
    fetchMock.mockResolvedValue(Response.json({ id: params.podId, status, env: { TOKEN: 'private' } }));
    const result = await invoke(`pod:${action}`);
    expect(result).toEqual({ id: params.podId, status });
    expect(fetchMock).toHaveBeenCalledExactlyOnceWith(`${podUrl}/action`, expect.objectContaining({
      method: 'POST',
      headers: expect.objectContaining({
        Authorization: 'Bearer rp_test_key',
        'Content-Type': 'application/json',
      }),
      body: JSON.stringify({ action }),
    }));
  });

  it('gets the public mapping for port 8000 without sending credentials in the URL or body', async () => {
    fetchMock.mockResolvedValue(Response.json({
      id: params.podId, status: 'RUNNING',
      runtime: { ports: [
        { private: 22, ip: '192.0.2.1', public: 32222 },
        { private: 8000, ip: null, public: null },
        { private: 8000, ip: '192.0.2.2', public: 38000 },
      ] },
    }));

    await expect(invoke('pod:status')).resolves.toEqual({ status: 'RUNNING', ip: '192.0.2.2', port: 38000 });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(podUrl);
    expect(init?.method).toBe('GET');
    expect(init?.body).toBeUndefined();
    expect(init?.headers).toMatchObject({ Authorization: 'Bearer rp_test_key' });
  });

  it('rejects unsafe pod IDs before sending an authenticated request', async () => {
    await expect(invoke('pod:start', { ...params, podId: '../other?key=x' })).rejects.toThrow(/pod id/i);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rejects invalid API keys without putting them in a fetch error', async () => {
    await expect(invoke('pod:status', { ...params, runpodKey: 'invalid\nkey' }))
      .rejects.toThrow(/^A valid RunPod API key is required\.$/);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('reports failed actions without relaying a response that echoes the key', async () => {
    fetchMock.mockResolvedValue(Response.json({ detail: params.runpodKey }, { status: 403 }));
    await expect(invoke('pod:stop')).rejects.toThrow(/^RunPod pod stop failed \(HTTP 403\)\.$/);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
