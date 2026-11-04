<template>
  <div class="product-card" @click="$router.push(`/product/${product.id}`)">
    <img :src="product.img" alt="product.name" class="product-img" />
    <h3 class="product-name">{{ product.name }}</h3>
    <p class="product-price">¥{{ product.price }}</p>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.product-card {
  width: 280px;
  border: 1px solid #eee;
  padding: 16px;
  cursor: pointer;
}
.product-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
</style>