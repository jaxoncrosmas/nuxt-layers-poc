export default defineEventHandler((event) => {
  console.log('Received GET /api/v1/users');
  
  const config = useRuntimeConfig()
  console.log('Backend Service URL:', config.backendServiceUrl)
  
  // const response = await $fetch(`${config.backendServiceUrl}/users`)
  
  return {
    success: true,
    data: [
      { id: 1, name: 'John Doe', role: 'Admin' },
      { id: 2, name: 'Jane Smith', role: 'User' },
      { id: 3, name: 'Bob Johnson', role: 'User' }
    ]
  }
});