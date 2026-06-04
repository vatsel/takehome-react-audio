import type { FileScale } from "./models";

export const getFileSize = (bytes: number): [number, FileScale] => {
  if (bytes >= 1024 * 1024 * 1024) return [bytes / (1024 * 1024 * 1024), 'Gb'];
  if (bytes >= 1024 * 1024)        return [bytes / (1024 * 1024), 'Mb'];
  return [bytes / 1024, 'Kb'];
};
