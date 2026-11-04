<template>
  <div class="product-list">
    <h1>长岗死飞自行车清单</h1>

 <!-- 第一个商品卡片 -->
    <div class="product-card">
      <img 
        :src="img1"
        alt="长岗竞速款死飞" 
        class="product-img"
        @click="openImagePreview(img1)"
      />
    
      <h3>长岗竞速款死飞</h3>
      <p>价格：¥199</p>
      <p>特点：轻量化车架，高刚性轮组</p>
      <!-- 新增加入购物车按钮 -->
      <button @click="addToCart({ id: 1, name: '长岗竞速款死飞', price: 199, img: img1 })">加入购物车</button>
    </div>

    

    <!-- 第二个商品卡片 -->
    <div class="product-card">
      <img 
        :src="img2"
        alt="长岗复古款死飞" 
        class="product-img"
        @click="openImagePreview(img2)"
      />
   
      <h3>长岗复古款死飞</h3>
      <p>价格：¥299</p>
      <p>特点：经典配色，舒适握把</p>
      <!-- 新增加入购物车按钮 -->
      <button @click="addToCart({ id: 2, name: '长岗复古款死飞', price: 299, img: img2 })">加入购物车</button>
    </div>

    <!-- 第三个商品卡片 -->
    <div class="product-card">
      <img 
        :src="img3"
        alt="长岗飞天款死飞" 
        class="product-img"
        @click="openImagePreview(img3)"
      />
    
      <h3>长岗飞天款死飞</h3>
      <p>价格：¥399</p>
      <p>特点：牛角倒钩，飞牛在天</p>
      <!-- 新增加入购物车按钮 -->
      <button @click="addToCart({ id: 3, name: '长岗飞天款死飞', price: 399, img: img3 })">加入购物车</button>
    </div>

<!-- 去购物车按钮 -->
    <div class="cart-btn-wrap">
      <button @click="$router.push('/cart')" class="go-cart-btn">去购物车查看</button>
    </div>


      <!-- 图片预览弹窗（添加到template末尾） -->
    <div class="image-preview" v-if="previewImg">
      <img :src="previewImg" alt="大图预览" class="preview-img">
      <button class="close-btn" @click="previewImg = ''">关闭</button>
    </div>

  </div>
</template>






<script setup>
import { ref } from 'vue'

// 👇 【新增1】补全缺失的useRouter导入（之前没加这行，会报错）
import { useRouter } from 'vue-router'
// 👇 【新增2】导入你的cartStore（之前没加这行，无法调用购物车方法）
import { useCartStore } from '../stores/cartStore'
// 👇 【新增3】初始化路由和cartStore（之前只写了router=useRouter()但没导入，会报错）
const router = useRouter()
const cartStore = useCartStore()

// 1. 先导入所有图片（替换成你实际的图片名）
// 导入图片的正确相对路径
import img1 from '../assets/Snipaste_2026-01-06_21-40-14.png'
import img2 from '../assets/Snipaste_2026-01-06_21-39-50.png'
import img3 from '../assets/Snipaste_2026-01-06_21-39-28.png'


// 2. 预览图状态
const previewImg = ref('')
// 3. 打开预览的方法（直接用导入的图片变量）
const openImagePreview = (img) => {
  previewImg.value = img
}

const addToCart = (product) => {
  cartStore.addToCart(product)
  alert(`${product.name}已加入购物车！`)

}


</script>


<style scoped>
/* 商品卡片样式 */
.product-card {
  border: 1px solid #eee;
  padding: 15px;
  margin: 10px 0;
  border-radius: 8px;
  text-align: center;
}

/* 商品图片样式 */
.product-img {
  width: 200px;
  height: 150px;
  object-fit: cover;
  border-radius: 4px;
  cursor: pointer;
  transition: transform 0.3s;
}
.product-img:hover {
  transform: scale(1.05);
}

/* 图片预览弹窗样式 */
.image-preview {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.8);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 999;
}
.preview-img {
  max-width: 80%;
  max-height: 80%;
}
.close-btn {
  margin-top: 20px;
  padding: 8px 20px;
  background: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}


/* 新增按钮样式 */
.product-card button {
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 10px;
}
.product-card button:hover {
  background: #359469;
}
.cart-btn-wrap {
  text-align: center;
  margin-top: 20px;
}
.go-cart-btn {
  padding: 10px 24px;
  background: #2c3e50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}
.go-cart-btn:hover {
  background: #34495e;

}
</style>