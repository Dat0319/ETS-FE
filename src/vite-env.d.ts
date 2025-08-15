/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_APP_REQUEST_URL: string;
  readonly VITE_APP_REDIRECT_URL: string;
  readonly VITE_APP_LOGIN_MICROSOFT_PATH: string;
  readonly VITE_APP_LOGIN_MICROSOFT_CONFIGURE_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
