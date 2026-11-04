<!-- <script setup>
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <HelloWorld msg="Vite + Vue" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style> -->



<template>
  <div id="app">
    <!-- 全局导航栏 -->
    <Navbar />
    <!-- 路由出口（显示当前路由对应的页面） -->
    <router-view />
  </div>
</template>

<script setup>
// 导入导航栏组件
import Navbar from './components/Navbar.vue'
</script>

<style scoped>
/* 全局样式 */
.content {
  width: 90%;
  margin: 20px auto;
}
</style>