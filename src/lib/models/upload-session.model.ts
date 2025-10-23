/**
 * Upload Session Model - ĐƠN GIẢN
 * 
 * Đặt file này tại: /lib/models/upload-session.model.ts
 * 
 * CHỈ lưu upload_url và progress_url
 */

import mongoose from 'mongoose';

const UploadSessionSchema = new mongoose.Schema({
  upload_url: { type: String, required: true },
  progress_url: { type: String, required: true },
  created_at: { type: Date, default: Date.now }
});

export const UploadSession = mongoose.models.UploadSession || 
  mongoose.model('UploadSession', UploadSessionSchema);