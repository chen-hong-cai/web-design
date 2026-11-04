<template>
  <div class="blog-list-page">
    <!-- 原有页面文字 -->
    <div class="page-desc">这里是死飞自行车演示页面</div>

    <!-- 新增：视频播放模块 -->
    <div class="video-wrapper">
      <h3>死飞自行车演示视频</h3>
      <!-- B站视频iframe嵌入 -->
      <iframe 
        class="demo-video"
        :src="videoIframeUrl"
        scrolling="no"
        border="0"
        frameborder="no"
        framespacing="0"
        allowfullscreen="true"
      ></iframe>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// B站视频BV号（从你的链接中提取：BV1dTwne1E8F）
const videoBv = ref('BV1dTwne1E8F')
// 拼接B站iframe播放链接（start=5.8对应你原链接的?t=5.8）
const videoIframeUrl = ref(`https://player.bilibili.com/player.html?bvid=${videoBv.value}&page=1&start=5.8`)
</script>

<style scoped>
/* 页面整体样式 */
.blog-list-page {
  width: 90%;
  max-width: 1000px;
  margin: 50px auto;
  padding: 20px;
}

/* 原有文字样式优化 */
.page-desc {
  font-size: 18px;
  color: #333;
  margin-bottom: 30px;
}

/* 视频容器样式 */
.video-wrapper {
  margin-top: 20px;
}
.video-wrapper h3 {
  color: #2c3e50;
  margin-bottom: 15px;
}

/* 视频播放框样式 */
.demo-video {
  width: 100%;
  max-width: 800px;
  height: 450px; /* 16:9比例，800宽度对应450高度 */
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

/* 响应式适配 */
@media (max-width: 768px) {
  .demo-video {
    height: 300px;
  }
}
</style>