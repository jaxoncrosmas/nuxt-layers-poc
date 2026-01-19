<template>
  <div style="display: flex; height: 100vh; flex-direction: column;">
    <header style="background-color: #2c3e50; color: white; padding: 15px 20px;">
      <h1 style="margin: 0; font-size: 24px;">My Container App</h1>
    </header>
    
    <div style="display: flex; flex: 1; overflow: hidden;">
      <aside style="width: 250px; background-color: #34495e; color: white; padding: 20px; overflow-y: auto;">
        <nav>
          <h3 style="margin-top: 0;">Applications</h3>
          <ul style="list-style: none; padding: 0;">
            <li style="margin-bottom: 10px;">
              <NuxtLink to="/app1" style="color: white; text-decoration: none; display: block; padding: 10px; background-color: #2c3e50; border-radius: 4px;">
                Application 1
              </NuxtLink>
            </li>
            <li style="margin-bottom: 10px;">
              <NuxtLink to="/app2" style="color: white; text-decoration: none; display: block; padding: 10px; background-color: #2c3e50; border-radius: 4px;">
                Application 2
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </aside>
      
      <main style="flex: 1; padding: 20px; overflow-y: auto; background-color: #ecf0f1;">
        <slot />
      </main>
    </div>
  </div>
</template>