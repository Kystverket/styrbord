import { FileAndExif, FileUploaderProps } from '~/components/kystverket/FileUploader/FileUploader';
import { FileInfo, UploadFileError, UploadFileResult } from './FileUploader.types';
import { v4 } from 'uuid';

type FileUploaderFilters = Pick<FileUploaderProps, 'maxSizeInBytes' | 'allowedFileTypes' | 'maxFiles'>;

// Browsers report an empty File.type for .geojson, since most OSes have no MIME type registered for it.
const getContentType = (file: File): string =>
  file.type || (file.name.toLowerCase().endsWith('.geojson') ? 'application/geo+json' : '');

/**
 * Adds the picked files to the list and uploads the accepted ones.
 *
 * Uploads finish long after the files were picked, and the field may have changed in the meantime
 * (another file deleted, the form reset). So each update reads the current list with `getState`
 * and changes only its own entry, and `onChange` must reach the parent's latest callback, not the
 * one from when the files were picked: calling an old one would write back the parent's old data.
 */
export const onFilesChanged = (
  files: FileAndExif[],
  getState: () => FileInfo[],
  uploadFile: (file: FormData) => Promise<UploadFileResult>,
  onChange: (files: FileInfo[]) => void,
  t: (key: string) => string,
  filters?: FileUploaderFilters,
) => {
  const state = getState();
  const addedFiles: FileInfo[] = [];
  const fileObjectsByContextId: Record<string, File> = {};

  const { acceptedFiles, rejectedFiles } = validateFiles(files, state.length, filters);

  // Add accepted files with uploading status
  acceptedFiles.forEach((fileAndExif) => {
    const contextId = v4();

    addedFiles.push({
      contextId,
      fileName: fileAndExif.file.name,
      status: 'uploading',
      contentType: getContentType(fileAndExif.file),
      exif: fileAndExif.exif,
    });

    fileObjectsByContextId[contextId] = fileAndExif.file;
  });
  // Add rejected files with error status
  rejectedFiles.forEach((rejection) => {
    const contextId = v4();
    addedFiles.push({
      contextId,
      fileName: rejection.file.file.name,
      status: 'error',
      contentType: getContentType(rejection.file.file),
      exif: rejection.file.exif,
      error: t(`errors.${rejection.reason}`),
    });
  });

  onChange([...state, ...addedFiles]);

  // Replaces the file's entry in the current list. A file removed while it uploaded stays removed.
  const updateFile = (contextId: string, update: (file: FileInfo) => FileInfo) => {
    const current = getState();
    if (!current.some((f) => f.contextId === contextId)) {
      return;
    }
    onChange(current.map((f) => (f.contextId === contextId ? update(f) : f)));
  };

  Object.keys(fileObjectsByContextId).forEach(async (contextId) => {
    try {
      const formData = new FormData();
      const file = fileObjectsByContextId[contextId];
      formData.append('file', file, file.name);

      const result = await uploadFile(formData);
      if (result.success) {
        updateFile(contextId, ({ error: _error, ...f }) => ({ ...f, storageId: result.storageId, status: 'uploaded' }));
      } else {
        updateFile(contextId, (f) => ({
          ...f,
          status: 'error',
          error: t(`errors.${result.error || 'unknown-error'}`),
        }));
      }
    } catch (error) {
      console.error('Error when uploading', error);
      updateFile(contextId, (f) => ({ ...f, status: 'error', error: t('errors.unknown-error') }));
    }
  });
};

const validateFiles = (newFiles: FileAndExif[], currentLength: number, filters: FileUploaderFilters | undefined) => {
  const acceptedFiles: FileAndExif[] = [];
  const rejectedFiles: Array<{ file: FileAndExif; reason: UploadFileError }> = [];

  for (const [idx, file] of newFiles.entries()) {
    if (filters === undefined) {
      acceptedFiles.push(file);
      continue;
    }

    const acceptedFileSize = isAcceptedSize(file.file, filters.maxSizeInBytes);
    const acceptedFileType = isAcceptedFileType(file.file, filters.allowedFileTypes);
    const isWithinMaxLimit = filters.maxFiles ? currentLength + idx < filters.maxFiles : true;

    if (!acceptedFileSize) {
      rejectedFiles.push({ file, reason: 'file-too-large' });
    } else if (!acceptedFileType) {
      rejectedFiles.push({ file, reason: 'invalid-file-type' });
    } else if (!isWithinMaxLimit) {
      rejectedFiles.push({ file, reason: 'over-files-limit' });
    } else {
      acceptedFiles.push(file);
    }
  }

  return { acceptedFiles, rejectedFiles };
};

const isAcceptedSize = (file: File, maxSizeInBytes: FileUploaderProps['maxSizeInBytes'] | undefined): boolean => {
  if (maxSizeInBytes === undefined) return true;
  return file.size <= maxSizeInBytes;
};

const isAcceptedFileType = (file: File, allowedFileTypes: FileUploaderProps['allowedFileTypes'] | undefined) => {
  if (allowedFileTypes === undefined) return true;
  const normalizedAllowedTypes = allowedFileTypes.map((type) => type.trim().toLowerCase()).filter(Boolean);

  if (normalizedAllowedTypes.length === 0) {
    return true;
  }

  const fileName = file.name.toLowerCase();
  const fileMimeType = getContentType(file).toLowerCase();

  return normalizedAllowedTypes.some((allowedType) => {
    if (allowedType.startsWith('.')) {
      return fileName.endsWith(allowedType);
    }

    if (allowedType.endsWith('/*')) {
      const mimePrefix = allowedType.slice(0, -1);
      return fileMimeType.startsWith(mimePrefix);
    }

    return fileMimeType === allowedType;
  });
};
