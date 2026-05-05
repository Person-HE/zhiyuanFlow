import request from './request';
import type { UploadFileVO } from '../types/upload';

export const uploadApi = {
  uploadPostImage: async (file: File): Promise<UploadFileVO> => {
    const formData = new FormData();
    formData.append('file', file);
    return request.post('/files/post-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  uploadAvatar: async (file: File): Promise<UploadFileVO> => {
    const formData = new FormData();
    formData.append('file', file);
    return request.post('/files/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  uploadFile: async (file: File, directory?: string): Promise<UploadFileVO> => {
    const formData = new FormData();
    formData.append('file', file);
    if (directory) {
      formData.append('directory', directory);
    }
    return request.post('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  deleteFile: async (fileId: number): Promise<void> => {
    return request.delete(`/files/${fileId}`);
  },
};
