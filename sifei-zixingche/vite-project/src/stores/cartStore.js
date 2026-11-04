import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // 购物车商品列表
  const cartItems = ref([])

  // 加入购物车
  const addToCart = (product, quantity = 1) => {
    const existingItem = cartItems.value.find(item => item.id === product.id)
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cartItems.value.push({ ...product, quantity })
    }
  }

  // 修改商品数量
  const updateQuantity = (productId, newQuantity) => {
    const item = cartItems.value.find(item => item.id === productId)
    if (item) {
      item.quantity = newQuantity < 1 ? 1 : newQuantity
    }
  }

  // 删除购物车商品
  const removeFromCart = (productId) => {
    cartItems.value = cartItems.value.filter(item => item.id !== productId)
  }

  // 计算总金额
  const totalPrice = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  })

  // 计算商品总数
  const totalQuantity = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  return { cartItems, addToCart, updateQuantity, removeFromCart, totalPrice, totalQuantity }
})