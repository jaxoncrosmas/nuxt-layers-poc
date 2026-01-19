export const useEnvConfig = () => {
  const config = useRuntimeConfig()
  
  return {
    apiBaseUrl: config.public.apiBaseUrl,
    environment: config.public.environment,
    enableDebug: config.public.enableDebug,
    isProduction: config.public.environment === 'prod',
    isDevelopment: config.public.environment === 'dev',
    isLocal: config.public.environment === 'local'
  }
}