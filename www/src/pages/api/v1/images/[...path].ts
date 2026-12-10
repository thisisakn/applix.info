import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'node:fs';
import path from 'node:path';

export const config = {
  api: {
    responseLimit: false,
  },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).send('Method not allowed');
    return;
  }

  const pathParam = req.query.path;
  const segments = Array.isArray(pathParam) ? pathParam : [pathParam];

  if (
    segments.length === 0 ||
    segments.some(
      (segment) =>
        typeof segment !== 'string' ||
        segment.length === 0 ||
        segment.startsWith('.') ||
        segment === '.' ||
        segment === '..' ||
        segment.includes('/') ||
        segment.includes('\\'),
    )
  ) {
    res.status(400).send('File path is required');
    return;
  }

  const uploadDir = path.resolve(
    process.env.UPLOAD_FILE_DIR || path.join(process.cwd(), '..', 'media'),
  );
  const relativePath = segments.join('/');
  const filePath = path.resolve(uploadDir, relativePath);

  if (
    filePath !== uploadDir &&
    !filePath.startsWith(`${uploadDir}${path.sep}`)
  ) {
    res.status(400).send('File path is required');
    return;
  }

  try {
    const fileStat = await fs.promises.stat(filePath);
    if (!fileStat.isFile()) {
      res.status(404).send('Image not found');
      return;
    }

    const image = await fs.promises.readFile(filePath);
    const extension = path.extname(filePath).toLowerCase();
    const contentTypes: Record<string, string> = {
      '.avif': 'image/avif',
      '.gif': 'image/gif',
      '.jpeg': 'image/jpeg',
      '.jpg': 'image/jpeg',
      '.png': 'image/png',
      '.svg': 'image/svg+xml',
      '.webp': 'image/webp',
    };

    res.setHeader(
      'Content-Type',
      contentTypes[extension] || 'application/octet-stream',
    );
    res.setHeader('Content-Length', fileStat.size);
    res.setHeader(
      'Cache-Control',
      'public, max-age=86400, stale-while-revalidate=604800',
    );
    res.status(200).send(image);
  } catch (error) {
    if (
      error instanceof Error &&
      'code' in error &&
      (error as NodeJS.ErrnoException).code === 'ENOENT'
    ) {
      res.status(404).send('Image not found');
      return;
    }
    console.error('sendFile error:', error);
    res.status(404).send('Image not found');
  }
}
