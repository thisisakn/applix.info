import type { Request, Response } from 'express';
import path from 'path';
import { HTTP_STATUS_CODE, HTTP_CONFIG } from '@/config';
export default class ImageController {
  static async getImage(req: Request, res: Response) {
    // Supports Express 5 (req.params.filePath) AND Express 4 (req.params[0])
    const rawPath = req.params.filePath ?? req.params[0];
    const relativePath = Array.isArray(rawPath) ? rawPath.join('/') : rawPath;

    if (!relativePath) {
      res.status(HTTP_STATUS_CODE.BAD_REQUEST).send('File path is required');
      return;
    }

    const { UPLOAD_FILE_DIR } = HTTP_CONFIG;
    const options = {
      root: path.resolve(UPLOAD_FILE_DIR),
      dotfiles: 'deny' as const,
    };

    res.sendFile(relativePath, options, (err) => {
      if (err) {
        console.error('sendFile error:', err);
        if (!res.headersSent) {
          res.status(HTTP_STATUS_CODE.NOT_FOUND).send('Image not found');
        }
      }
    });
  }
}
