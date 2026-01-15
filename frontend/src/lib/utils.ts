import type { ItemPopulated } from '@schemas/itemSchema';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getCustodianDisplay = (custodian: ItemPopulated['custodian']) => {
  if (!custodian) return '—';
  if (typeof custodian === 'string') return custodian;
  return custodian.name || custodian.email || '—';
};

export async function imageSrcToFile(
  src: string,
  filename = 'image.png'
): Promise<File> {
  const res = await fetch(src);
  const blob = await res.blob();

  return new File([blob], filename, {
    type: blob.type,
  });
}
