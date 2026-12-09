import catalog from '../../data/resources.json';
import { asset } from '../../constants/assets';

export interface Resource {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level: string;
  audience: string;
  cover: string;
  pdf: string;
  filename: string;
  accent: string;
  /** False while the guide is still a placeholder: the card says "Segera hadir" instead of offering the PDF. */
  available: boolean;
}

export const RESOURCES: Resource[] = catalog.resources;
export const CATEGORIES: string[] = catalog.categories;

export const coverUrl = (r: Resource) => asset(r.cover);
export const pdfUrl = (r: Resource) => asset(r.pdf);

export const CHILD_GRADES = ['TK', 'Kelas 1-3 SD', 'Kelas 4-6 SD', 'SMP', 'SMA', 'Belum memiliki anak / lainnya'];
export const MORE_INTEREST = 'Masih ingin mengenal lebih jauh';
export const INTEREST_OPTIONS = [...RESOURCES.map((r) => r.title), MORE_INTEREST];
