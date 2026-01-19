export const useFeatureFlags = () => {
  const config = useRuntimeConfig()
  
  const isEnabled = (featureName: string): boolean => {
    return config.public.features[featureName] || false
  }
  
  return {
    isEnabled,
    features: config.public.features
  }
}