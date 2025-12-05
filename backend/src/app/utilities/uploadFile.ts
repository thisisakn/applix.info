
import type { Request, Response, NextFunction } from 'express';

import { HTTP_CONFIG } from '@/config';

const { UPLOAD_FILE_DIR } = HTTP_CONFIG;

export const uploadImage = (req: Request, res: Response, next?: NextFunction) => {
  const files = req.files;
  type TFile = {
    name?: string,
    mimetype: string,
    data: Buffer
    mv: any
  };
  const tmpfile = files?.imgFile as any as TFile;
  if (tmpfile) {
    const fileName = Date.now() + '-' + tmpfile.name?.replace(/ /g, "-")
    const filePath = UPLOAD_FILE_DIR + fileName;
    tmpfile.mv(filePath);
    res.status(200).json({
      message: '',
      fileName: fileName,
    })
  }
}