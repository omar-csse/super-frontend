type Env = {
  appName: string;
  msalClientId: string;
  msalTenantId: string;
  msalRedirectUri: string;
  isDev: boolean;
  isProd: boolean;
};

//
//

function required(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

//
//

export const env: Env = {
  appName: required(import.meta.env.VITE_APP_NAME, "VITE_APP_NAME"),

  msalClientId: required(
    import.meta.env.VITE_MSAL_CLIENT_ID,
    "VITE_MSAL_CLIENT_ID",
  ),

  msalTenantId: required(
    import.meta.env.VITE_MSAL_TENANT_ID,
    "VITE_MSAL_TENANT_ID",
  ),

  msalRedirectUri: required(
    import.meta.env.VITE_MSAL_REDIRECT_URI,
    "VITE_MSAL_REDIRECT_URI",
  ),

  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
};