import appConfig from "./appConfig";

const env = {
  BaseUrl: `${import.meta.env.VITE_APP_REQUEST_URL}${appConfig.apiPrefix}`,
  ApiTimeout: 15000,
  isProd: import.meta.env.VITE_APP_ENVIRONMENT === "PRODUCTION",
  isDev: import.meta.env.VITE_APP_ENVIRONMENT !== "PRODUCTION",
  loginPage: `${import.meta.env.VITE_APP_WEB_URL}/sign-in`,

  // API URL
  muleClientId: import.meta.env.VITE_APP_CLIENT_ID,
  muleClientSecret: import.meta.env.VITE_APP_CLIENT_SECRET,
  muleHost: import.meta.env.VITE_APP_HOST,
  hrdxUrl: import.meta.env.VITE_APP_REQUEST_API_URL,
  microsoftAuth: {
    loginPath: import.meta.env.VITE_APP_LOGIN_MICROSOFT_PATH,
    configId: import.meta.env.VITE_APP_LOGIN_MICROSOFT_CONFIGURE_ID,
    redirectUrl: import.meta.env.VITE_APP_REDIRECT_URL,
  },
};
export default env;
