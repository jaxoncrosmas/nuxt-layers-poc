<template>
  <div style="border: 2px solid #e74c3c; padding: 15px; margin: 20px 0; border-radius: 8px; background-color: #fdecea;">
    <h3 style="margin-top: 0; color: #c0392b;">App 2 Panel</h3>
    <p>{{ message }}</p>
    <input v-model="text" placeholder="Type something..." style="padding: 8px; width: 100%; margin-top: 10px; border: 1px solid #e74c3c; border-radius: 4px;" />
    <p v-if="text" style="margin-top: 10px;">You typed: <strong>{{ text }}</strong></p>
  </div>
</template>

<script setup>
  import { ref } from 'vue'

  const message = "This is a component that belongs only to App 2"
  const text = ref('')
</script>