<template>
  <div style="border: 2px solid #9b59b6; padding: 20px; margin: 20px 0; border-radius: 8px; background-color: #f4ecf7;">
    <h3 style="margin-top: 0; color: #8e44ad;">
      <slot name="title">Shared Card</slot>
    </h3>
    <div style="color: #555;">
      <slot />
    </div>
    <div v-if="showFooter" style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #9b59b6; font-size: 0.9em; color: #8e44ad;">
      {{ footerText }}
    </div>
  </div>
</template>

<script setup>
  defineProps({
    showFooter: {
      type: Boolean,
      default: true
    },
    footerText: {
      type: String,
      default: 'This is a shared component available to all apps'
    }
  })
</script>