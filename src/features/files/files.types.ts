export type FileItem = {
  id: string;
  owner: string;
  originalName: string;
  mimeType: string;
  size: number;
  createdAt: string;
};

export type FileListResponse = {
  files: FileItem[];
};

export type UploadResponse = {
  file: FileItem;
};
