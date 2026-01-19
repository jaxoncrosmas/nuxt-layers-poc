<script setup lang="ts">
  import EnvironmentBadge from '~/components/EnvironmentBadge.vue';
  import FeatureFlagIndicator from '~/components/FeatureFlagIndicator.vue';
</script>

<template>
  <div style="padding: 20px;">
    <h1>Welcome to the Container App</h1>
    <EnvironmentBadge />
    <FeatureFlagIndicator />
    <p>Please select an application from the sidebar to get started.</p>
    
    <div style="margin-top: 30px;">
      <h2>Available Applications:</h2>
      <ul>
        <li><NuxtLink to="/app1">Application 1</NuxtLink> - Dashboard and features</li>
        <li><NuxtLink to="/app2">Application 2</NuxtLink> - Settings and configuration</li>
      </ul>
    </div>
  </div>
</template>