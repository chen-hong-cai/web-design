<template>
  <div class="quantity-input">
    <button @click="handleMinus">-</button>
    <input type="number" v-model.number="quantity" min="1" />
    <button @click="handlePlus">+</button>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, watch, ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: Number,
    default: 1
  }
})

const emit = defineEmits(['update:modelValue'])

const quantity = ref(props.modelValue)

watch(quantity, (newVal) => {
  emit('update:modelValue', newVal)
})

const handleMinus = () => {
  if (quantity.value > 1) quantity.value--
}

const handlePlus = () => {
  quantity.value++
}
</script>

<style scoped>
.quantity-input {
  display: flex;
  align-items: center;
  gap: 8px;
}
button {
  width: 30px;
  height: 30px;
  cursor: pointer;
}
input {
  width: 50px;
  text-align: center;
}
</style>