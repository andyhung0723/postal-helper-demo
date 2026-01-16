<script setup lang="ts">
import PostalSearch from './components/PostalSearch.vue';
</script>

<template>
  <div class="app">
    <header class="header">
      <h1>郵遞區號查詢</h1>
    </header>
    <main class="main-content">
      <PostalSearch />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
    Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.app {
  min-height: 100vh;
}

.header {
  background-color: #007030;
  padding: 16px 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header h1 {
  color: #ffffff;
  font-size: 24px;
  font-weight: 600;
  text-align: center;
}

.main-content {
  padding: 24px;
}
</style>
