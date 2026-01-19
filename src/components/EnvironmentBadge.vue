<template>
  <div :style="badgeStyle">
    <strong>Environment:</strong> {{ environment.toUpperCase() }}
    <span v-if="enableDebug"> | Debug: ON</span>
  </div>
</template>

<script setup lang="ts">
const { environment, enableDebug } = useEnvConfig()

const badgeStyle = computed(() => {
  const baseStyle = 'padding: 10px; border-radius: 4px; margin: 10px 0; font-size: 0.9em;'
  
  if (environment === 'prod') {
    return baseStyle + ' background-color: #e74c3c; color: white;'
  } else if (environment === 'dev') {
    return baseStyle + ' background-color: #f39c12; color: white;'
  } else {
    return baseStyle + ' background-color: #3498db; color: white;'
  }
})
</script>