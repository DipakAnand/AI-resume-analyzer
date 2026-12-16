import type { Request, Response } from "express";

export const uploadResume = (
  req: Request,
  res: Response
): void => {

  if (!req.file) {
    res.status(400).json({
      success: false,
      message: "Please upload a PDF file"
    });
    return;
  }

  const file = req.file;

  const isPDF =
    file.buffer.subarray(0, 5).toString() === "%PDF-";

  if (!isPDF) {
    res.status(415).json({
      success: false,
      message: "Invalid PDF file"
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: "Resume uploaded successfully",
    data: {
      fileName: file.originalname,
      fileSize: file.size,
      mimeType: file.mimetype,
      isBuffer: Buffer.isBuffer(file.buffer)
    }
  });
};