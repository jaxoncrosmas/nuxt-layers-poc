<script setup lang="ts">
  import SharedCard from '~/components/SharedCard.vue';
  import App1Component from '../../components/App1Component.vue';
  
  const { isEnabled } = useFeatureFlags();
</script>

<template>
  <div style="padding: 20px;">
    <h1>App 1 - Dashboard</h1>
    <p>This is the main page of Application 1</p>

    <div v-if="isEnabled('featureX')">
      <p>Feature X is enabled!</p>
    </div>

    <div v-if="isEnabled('featureY')">
      <p>Feature Y is enabled!</p>
    </div>

    <SharedCard footer-text="Used in App 1">
      <template #title>App 1 using Shared Component</template>
      <p>This card component is shared across all applications in the monolith.</p>
      <p>App 1 can customize the content while using the same component structure.</p>
    </SharedCard>
    
    <App1Component />
    
    <NuxtLink to="/app1/feature">Go to App 1 Feature</NuxtLink>
  </div>
</template>