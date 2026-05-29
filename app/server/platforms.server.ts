import { serverEnv } from '~/config/env.server';

//
//

export interface Platform {
  title: string;
  description: string;
  icon?: string;
  iconText?: string;
  colorVariant: 'blue' | 'purple' | 'orange';
}

export interface PlatformGroups {
  coreSystems: Platform[];
  workplaceTools: Platform[];
  internalPlatforms: Platform[];
}

//
//

const DEFAULT_PLATFORMS: PlatformGroups = {
  coreSystems: [],
  workplaceTools: [],
  internalPlatforms: [],
};

//
//

function validatePlatforms(data: unknown): PlatformGroups {
  const groups = data as Record<string, unknown>;
  const requiredKeys: (keyof PlatformGroups)[] = ['coreSystems', 'workplaceTools', 'internalPlatforms'];

  for (const key of requiredKeys) {
    if (!Array.isArray(groups[key])) {
      throw new Error(`PLATFORMS is missing or has invalid "${key}" — expected an array`);
    }
  }

  return data as PlatformGroups;
}

//
//

let cached: PlatformGroups | null = null;

//
//

export async function getPlatforms(): Promise<PlatformGroups> {
  if (cached) return cached;

  try {
    const parsed = JSON.parse(serverEnv.platforms);
    cached = validatePlatforms(parsed);
    return cached;
  } catch (err) {
    throw new Error(`Invalid PLATFORMS config: ${(err as Error).message}`);
  }
}