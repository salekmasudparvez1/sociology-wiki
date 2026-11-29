import type { FastifyReply, FastifyRequest } from 'fastify';
import {
  createImageKitClientAuth,
  getImageKitStatus,
  uploadBase64ToImageKit,
} from '../utils/imagekit.ts';

export const imageController = {
  async status(_request: FastifyRequest, reply: FastifyReply) {
    return reply.send(getImageKitStatus());
  },

  async auth(request: FastifyRequest, reply: FastifyReply) {
    if (!request.authUser) {
      return reply.code(401).send({ error: 'Authentication required.' });
    }
    try {
      const authParams = createImageKitClientAuth();
      return reply.send(authParams);
    } catch (err) {
      return reply.code(503).send({ error: (err as Error).message });
    }
  },

  async upload(request: FastifyRequest, reply: FastifyReply) {
    if (!request.authUser) {
      return reply.code(401).send({ error: 'Sign in required to upload images.' });
    }

    const body = (request.body || {}) as Record<string, unknown>;
    const fileDataUrl = typeof body.fileDataUrl === 'string' ? body.fileDataUrl : '';
    const fileName = typeof body.fileName === 'string' ? body.fileName : 'archival-image.png';
    const folder = typeof body.folder === 'string' ? body.folder : 'sociology-thinkers';

    if (!fileDataUrl) {
      return reply.code(400).send({ error: 'fileDataUrl is required.' });
    }

    try {
      const uploaded = await uploadBase64ToImageKit({
        fileDataUrl,
        fileName,
        folder,
      });
      return reply.code(201).send(uploaded);
    } catch (err) {
      const message = (err as Error).message;
      const isNotConfigured = message.includes('not configured');
      return reply.code(isNotConfigured ? 503 : 400).send({ error: message });
    }
  },
};
