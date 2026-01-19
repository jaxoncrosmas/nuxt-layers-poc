<template>
  <div style="padding: 20px;">
    <h1>App 1 - Feature Page</h1>
    <p>This page demonstrates API integration using Controllers</p>
    
    <div style="background-color: #ecf0f1; padding: 15px; border-radius: 8px; margin: 20px 0;">
      <h3>Users from API (via UsersController):</h3>
      
      <div v-if="loading" style="color: #3498db;">Loading users...</div>
      <div v-else-if="error" style="color: #e74c3c;">Error: {{ error }}</div>
      <div v-else-if="users">
        <ul style="list-style: none; padding: 0;">
          <li v-for="user in users" :key="user.id" style="padding: 10px; margin: 5px 0; background-color: white; border-radius: 4px;">
            <strong>{{ user.name }}</strong> - {{ user.role }}
          </li>
        </ul>
        <button @click="refreshUsers" style="margin-top: 10px; padding: 8px 16px; background-color: #3498db; color: white; border: none; border-radius: 4px; cursor: pointer;">
          Refresh Users
        </button>
      </div>
    </div>
    
    <NuxtLink to="/app1">Back to App 1 Home</NuxtLink>
  </div>
</template>

<script setup lang="ts">
  import { UsersController } from '~/controllers/UsersController'

  const users = ref(null);
  const loading = ref(false);
  const error = ref(null);

  const fetchUsers = async () => {
    loading.value = true
    error.value = null
    
    try {
      const response = await UsersController.getUsers() as any;
      users.value = response.data
    } catch (e: any) {
      error.value = e.message || 'Failed to fetch users'
    } finally {
      loading.value = false
    }
  }

  const refreshUsers = () => {
    fetchUsers()
  }

  onMounted(() => {
    fetchUsers();
  })
</script>