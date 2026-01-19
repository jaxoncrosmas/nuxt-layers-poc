<template>
  <div style="border: 2px solid #3498db; padding: 15px; margin: 20px 0; border-radius: 8px; background-color: #e8f4f8;">
    <h3 style="margin-top: 0; color: #2980b9;">App 1 Widget</h3>
    <p>{{ message }}</p>
    <button @click="count++" style="padding: 8px 16px; background-color: #3498db; color: white; border: none; border-radius: 4px; cursor: pointer;">
      Clicked {{ count }} times
    </button>
  </div>
</template>

<script setup>
  import { ref } from 'vue'

  const message = "This is a component that belongs only to App 1"
  const count = ref(0)
</script>