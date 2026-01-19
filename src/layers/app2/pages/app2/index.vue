<script setup lang="ts">
  import SharedCard from '~/components/SharedCard.vue';
  import App2Component from '../../components/App2Component.vue';
</script>

<template>
  <div style="padding: 20px; background-color: #f0f0f0;">
    <h1>App 2 - Dashboard</h1>
    <p>This is the main page of Application 2</p>
    
    <SharedCard footer-text="Used in App 2">
      <template #title>App 2 using Shared Component</template>
      <p>The same SharedCard component is being used here in App 2.</p>
      <p>This demonstrates code reuse across layers without duplication.</p>
    </SharedCard>

    <App2Component />
    
    <NuxtLink to="/app2/settings">Go to App 2 Settings</NuxtLink>
  </div>
</template>