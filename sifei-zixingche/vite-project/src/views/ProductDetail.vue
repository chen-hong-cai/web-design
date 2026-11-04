<template>
  <div class="product-detail" v-if="product">
    <div class="product-info">
      <img :src="product.img" alt="product.name" />
      <div>
        <h1>{{ product.name }}</h1>
        <p class="price">¥{{ product.price }}</p>
        <p class="desc">{{ product.desc }}</p>
        <QuantityInput v-model="quantity" />
        <button @click="addToCart">加入购物车</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '../stores/cartStore'
import { getProductDetail } from '../api/request'
import QuantityInput from '../components/QuantityInput.vue'

const route = useRoute()
const cartStore = useCartStore()
const product = ref(null)
const quantity = ref(1)

onMounted(async () => {
  const res = await getProductDetail(route.params.id)
  product.value = res.data
})

const addToCart = () => {
  cartStore.addToCart(product.value, quantity.value)
  alert('加入购物车成功！')
}
</script>

<style scoped>
.product-detail {
  display: flex;
  padding: 20px;
  gap: 20px;
}
.product-info img {
  width: 400px;
  height: 300px;
  object-fit: cover;
}
</style>