import { Directory, File, Paths } from 'expo-file-system';
import { procedures } from '@/features/procedures';

export const OFFLINE_PACK_TOTAL = 48;

const packDirectoryName = 'demarchescm-offline-pack';
const stagingDirectoryName = `${packDirectoryName}-staging`;

export type OfflinePackStats = {
  completed: number;
  total: number;
  sizeBytes: number;
};

function getPackDirectory() {
  return new Directory(Paths.document, packDirectoryName);
}

function getStagingDirectory() {
  return new Directory(Paths.document, stagingDirectoryName);
}

function getMockPackEntries() {
  return Array.from({ length: OFFLINE_PACK_TOTAL }, (_, index) => {
    const procedure = procedures[index % procedures.length];

    return {
      ...procedure,
      id: `offline-procedure-${index + 1}`,
      title: index < procedures.length
        ? procedure.title
        : `${procedure.title} — fiche locale ${index + 1}`,
      requirements: [...procedure.requirements],
      steps: [...procedure.steps],
      sources: [...procedure.sources],
      offlineMock: true,
    };
  });
}

export function getOfflinePackStats(): OfflinePackStats {
  const directory = getPackDirectory();

  if (!directory.exists) {
    return { completed: 0, total: OFFLINE_PACK_TOTAL, sizeBytes: 0 };
  }

  const files = directory.list().filter((item): item is File => item instanceof File);
  return {
    completed: files.length,
    total: OFFLINE_PACK_TOTAL,
    sizeBytes: files.reduce((total, file) => total + (file.size ?? 0), 0),
  };
}

export async function syncMockOfflinePack(
  onProgress: (completed: number, total: number) => void,
): Promise<OfflinePackStats> {
  const staging = getStagingDirectory();
  const destination = getPackDirectory();

  if (staging.exists) {
    staging.delete();
  }
  staging.create({ intermediates: true });

  const entries = getMockPackEntries();

  try {
    for (const [index, entry] of entries.entries()) {
      const file = new File(staging, `${entry.id}.json`);
      file.create({ intermediates: true, overwrite: true });
      await file.write(JSON.stringify(entry));
      onProgress(index + 1, entries.length);
      await new Promise<void>((resolve) => setTimeout(resolve, 16));
    }

    if (destination.exists) {
      destination.delete();
    }
    await staging.move(destination);
  } catch (error) {
    if (staging.exists) {
      staging.delete();
    }
    throw error;
  }

  return getOfflinePackStats();
}

export function clearOfflinePack(): OfflinePackStats {
  const directory = getPackDirectory();

  if (directory.exists) {
    directory.delete();
  }

  return getOfflinePackStats();
}
