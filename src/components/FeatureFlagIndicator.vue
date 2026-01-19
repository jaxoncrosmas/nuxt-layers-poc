<template>
  <div style="background-color: #ecf0f1; padding: 15px; border-radius: 8px; margin: 20px 0;">
    <h4 style="margin-top: 0;">🚩 Feature Flags Status</h4>
    <ul style="list-style: none; padding: 0;">
      <li v-for="(value, key) in features" :key="key" style="padding: 5px 0;">
        <span :style="value ? 'color: #27ae60; font-weight: bold;' : 'color: #95a5a6;'">
          {{ value ? '✓' : '✗' }}
        </span>
        {{ formatFeatureName(key) }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const { features } = useFeatureFlags()

const formatFeatureName = (name: string) => {
  return name.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())
}
</script>