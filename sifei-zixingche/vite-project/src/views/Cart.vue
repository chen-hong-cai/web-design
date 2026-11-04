<template>
  <div class="cart">
    <h1>我的购物车</h1>
    <div class="cart-list" v-if="cartStore.cartItems.length">
      <div class="cart-item" v-for="item in cartStore.cartItems" :key="item.id">
        <img :src="item.img" alt="item.name" class="item-img" />
        <div class="item-info">
          <h3>{{ item.name }}</h3>
          <p>单价：¥{{ item.price }}</p>
          <QuantityInput v-model="item.quantity" @update:modelValue="cartStore.updateQuantity(item.id, $event)" />
          <p>小计：¥{{ (item.price * item.quantity).toFixed(2) }}</p>
          <button @click="cartStore.removeFromCart(item.id)">删除</button>
        </div>
      </div>
      <div class="cart-total">
        <p>商品总数：{{ cartStore.totalQuantity }}</p>
        <p>总金额：¥{{ cartStore.totalPrice }}</p>
      </div>
    </div>
    <p v-else>购物车为空~</p>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cartStore'
import QuantityInput from '../components/QuantityInput.vue'

const cartStore = useCartStore()
</script>

<style scoped>
.cart-item {
  display: flex;
  padding: 16px;
  border-bottom: 1px solid #eee;
  gap: 16px;
}
.item-img {
  width: 100px;
  height: 80px;
  object-fit: cover;
}
.cart-total {
  margin-top: 20px;
  font-size: 18px;
  font-weight: bold;
}
</style>