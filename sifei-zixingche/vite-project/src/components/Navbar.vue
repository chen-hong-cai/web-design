<template>
  <nav class="navbar">
    <router-link to="/">首页</router-link>
    <router-link to="/products">商品列表</router-link>
    <router-link to="/cart">购物车</router-link>
    <router-link to="/blogs">博客列表</router-link>

  </nav>
</template>

<script setup>
// 无需额外逻辑
</script>

<style scoped>
.navbar {
  padding: 10px;
  background: #f5f5f5;
  gap: 20px;
  display: flex;
}
</style>