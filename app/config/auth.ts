import {
  PublicClientApplication,
  EventType,
  LogLevel,
  type Configuration,
  type EventMessage,
  type AuthenticationResult,
} from '@azure/msal-browser';

import { env } from '~/config/env';

//
//

const msalConfig: Configuration = {
  auth: {
    clientId: env.msalClientId,
    authority: `https://login.microsoftonline.com/${env.msalTenantId}`,
    redirectUri: env.msalRedirectUri,
    postLogoutRedirectUri: '/login',
  },
  cache: {
    cacheLocation: 'sessionStorage',
  },
  system: {
    loggerOptions: {
      logLevel: LogLevel.Warning,
    },
    allowRedirectInIframe: false,
  },
};

//
//

export const loginRequest = {
  scopes: ['openid', 'profile', 'email', 'User.Read'],
};

//
//

export const msalInstance = new PublicClientApplication(msalConfig);

//
//

export const msalInitPromise = msalInstance.initialize().then(() => {
  return msalInstance.handleRedirectPromise();
});

//
//

msalInstance.addEventCallback((event: EventMessage) => {
  if (event.eventType === EventType.LOGIN_SUCCESS && event.payload) {
    const result = event.payload as AuthenticationResult;
    msalInstance.setActiveAccount(result.account);
  }
});