import type { ServerResponse } from 'node:http';

const MAX_CLIENTS = 250;
const clients = new Set<ServerResponse>();

export const notificationHub = {
  addClient(res: ServerResponse): () => void {
    if (clients.size >= MAX_CLIENTS) {
      const oldest = clients.values().next().value;
      if (oldest) {
        clients.delete(oldest);
        try {
          oldest.end();
        } catch {
          // ignore
        }
      }
    }

    clients.add(res);
    try {
      res.write(': connected\n\n');
    } catch {
      clients.delete(res);
    }

    const keepAlive = setInterval(() => {
      if (res.writableEnded || res.destroyed) {
        clearInterval(keepAlive);
        clients.delete(res);
        return;
      }
      try {
        res.write(': keepalive\n\n');
      } catch {
        clearInterval(keepAlive);
        clients.delete(res);
      }
    }, 25000);

    const cleanup = () => {
      clearInterval(keepAlive);
      clients.delete(res);
    };

    res.on('close', cleanup);
    res.on('error', cleanup);
    return cleanup;
  },

  broadcast(eventName: string, payload: unknown): void {
    const serialized = `event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
    for (const client of clients) {
      if (client.writableEnded || client.destroyed) {
        clients.delete(client);
        continue;
      }
      try {
        client.write(serialized);
      } catch {
        clients.delete(client);
      }
    }
  },
};
