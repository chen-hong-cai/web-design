<template>
  <div class="home-container">
    <!-- 店铺  -->
    <div class="banner">
      
      <div class="banner-text">
        <h1>长岗死飞自行车专卖店</h1>
        <p>专注死飞设计 · 极致骑行体验</p>
      </div>
    </div>

    <!-- 点击 -->
    <div class="guide-section">
      <p>点击下方按钮，进入商品列表选购</p>
      <router-link to="/products" class="guide-btn">
        进入商品列表
      </router-link>
    </div>

    <!-- 店铺特色 -->
    <div class="feature-section">
      <h2>我们的优势</h2>
      <div class="features">
        <div class="feature-item">
          <span class="icon">🛠️</span>
          <p>专业定制</p>
        </div>
        <div class="feature-item">
          <span class="icon">🚚</span>
          <p>全国包邮</p>
        </div>
        <div class="feature-item">
          <span class="icon">🔧</span>
          <p>终身售后</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  color: #333;
}

/* banner 样式 */
.banner {
  position: relative;
  margin-bottom: 30px;
  border-radius: 8px;
  overflow: hidden;
}
.banner-img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  filter: brightness(0.7);
}
.banner-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}
.banner-text h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
}
.banner-text p {
  font-size: 1.2rem;
  opacity: 0.9;
}

/* 引导区样式 */
.guide-section {
  text-align: center;
  margin: 40px 0;
}
.guide-section p {
  font-size: 1.1rem;
  margin-bottom: 20px;
}
.guide-btn {
  padding: 10px 30px;
  background: #2c98f0;
  color: #fff;
  border-radius: 4px;
  text-decoration: none;
  transition: background 0.3s;
}
.guide-btn:hover {
  background: #1a7edb;
}

/* 特色区样式 */
.feature-section {
  text-align: center;
  margin: 50px 0;
}
.features {
  display: flex;
  justify-content: space-around;
  margin-top: 20px;
}
.feature-item {
  text-align: center;
}
.feature-item .icon {
  font-size: 2rem;
  margin-bottom: 10px;
}
</style>