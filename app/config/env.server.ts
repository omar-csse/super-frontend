import { env } from '~/config/env';

//
//

function requiredServer(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing server environment variable: ${name}`);
  }

  return value;
}

//
//

function decodeBase64(encoded: string, name: string): string {
  try {
    return atob(encoded);
  } catch {
    throw new Error(`Failed to decode Base64 for ${name}`);
  }
}

//
//

const rawPlatforms = process.env.PLATFORMS;

export const serverEnv = {
  ...env,
  platforms: rawPlatforms ? decodeBase64(rawPlatforms, 'PLATFORMS') : '{"coreSystems":[],"workplaceTools":[],"internalPlatforms":[]}',
};
 
