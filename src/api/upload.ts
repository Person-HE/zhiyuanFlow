export interface UploadResponse {
  url: string;
  filename: string;
  size: number;
  mimeType?: string;
}

interface UploadParams {
  type?: 'image' | 'avatar';
  maxSize?: number;
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateMockUrl = (type: 'avatar' | 'image'): string => {
  const seed = Date.now();
  if (type === 'avatar') {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
  }
  return `https://picsum.photos/seed/${seed}/800/600`;
};

export const uploadApi = {
  upload: async (files: File[], params?: UploadParams): Promise<UploadResponse[]> => {
    await delay(800);
    const { type = 'image' } = params || {};
    
    return files.map((file) => ({
      url: generateMockUrl(type),
      filename: file.name,
      size: file.size,
      mimeType: file.type,
    }));
  },

  uploadImage: async (file: File): Promise<UploadResponse> => {
    await delay(800);
    return {
      url: generateMockUrl('image'),
      filename: file.name,
      size: file.size,
      mimeType: file.type,
    };
  },

  uploadAvatar: async (file: File): Promise<UploadResponse> => {
    await delay(600);
    return {
      url: generateMockUrl('avatar'),
      filename: file.name,
      size: file.size,
      mimeType: file.type,
    };
  },

  uploadImages: async (files: File[]): Promise<UploadResponse[]> => {
    await delay(1000);
    return files.map((file) => ({
      url: generateMockUrl('image'),
      filename: file.name,
      size: file.size,
      mimeType: file.type,
    }));
  },
};
