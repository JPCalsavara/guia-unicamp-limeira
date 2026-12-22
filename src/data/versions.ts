import content from '@/content/data/versions.json';

export interface VersionRelease {
  version: string;
  tag: string;
  date: string;
  title: string;
  highlights: string[];
  type: 'major' | 'minor' | 'patch';
  githubUrl: string;
}

export const versionsData: VersionRelease[] = content.versionsData as VersionRelease[];
