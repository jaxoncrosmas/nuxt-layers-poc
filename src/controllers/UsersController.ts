export class UsersController {
  private static API_BASE_URL = '/api/v1/users'

  static async getUsers() {
    try {
      const response = await $fetch(UsersController.API_BASE_URL, {
        method: 'GET'
      })
      return response
    } catch (error: any) {
      console.error('Error fetching users:', error)
      throw error
    }
  }
}