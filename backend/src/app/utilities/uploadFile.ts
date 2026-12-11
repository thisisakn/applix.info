
import type { Request, Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';

import { HTTP_CONFIG, HTTP_STATUS_CODE } from '@/config';

export const uploadImage = async (req: Request, res: Response) => {
  const fileDirType: string = req.body?.type || '2';
  console.log('fileDirType',fileDirType)
  const uploadedFile = req.files?.imgFile;
  const file = Array.isArray(uploadedFile) ? uploadedFile[0] : uploadedFile;

  if (!file) {
    res.status(HTTP_STATUS_CODE.BAD_REQUEST).json({
      message: 'Image file is required',
    });
    return;
  }

  if (file.truncated) {
    res.status(HTTP_STATUS_CODE.BAD_REQUEST).json({
      message: 'Image file exceeds the upload size limit',
    });
    return;
  }

  const uploadDirectory = HTTP_CONFIG.UPLOAD_FILE_DIR;
  if (!uploadDirectory) {
    throw new Error('UPLOAD_FILE_DIR is not configured');
  }

  const safeName = path
    .basename(file.name)
    .replace(/[^a-zA-Z0-9._-]/g, '-');
  if (!safeName || safeName === '.' || safeName === '..') {
    res.status(HTTP_STATUS_CODE.BAD_REQUEST).json({
      message: 'Invalid image file name',
    });
    return;
  }

  const fileName = `${Date.now()}-${safeName}`;
  const directoryPath = path.resolve(uploadDirectory)+(fileDirType=="1"?"/articles":"");
  const filePath = path.join(directoryPath, fileName);
  console.log('directoryPath=>',directoryPath)
  await fs.mkdir(directoryPath, { recursive: true });
  console.log('filePath=>',filePath)
  await file.mv(filePath);

  res.status(HTTP_STATUS_CODE.OK).json({
    message: '',
    fileName,
  });
}