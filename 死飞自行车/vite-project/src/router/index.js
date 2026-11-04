import { createRouter, createWebHistory } from 'vue-router'// 先导入基础页面组件（后续需在src/views下创建
import Home from '../views/Home.vue'
import ProductList from '../views/ProductList.vue'
import ProductDetail from '../views/ProductDetail.vue'
import Cart from '../views/Cart.vue'
import BlogList from '../views/BlogList.vue'
import BlogDetail from '../views/BlogDetail.vue'


// 定义路由规则
const routes =[
      { path: '/', name: 'Home', component: Home },
      { path: '/products', name: 'ProductList', component: ProductList },
      { path: '/product/:id', name: 'ProductDetail', component: ProductDetail, props: true },
      { path: '/cart', name: 'Cart', component: Cart },
      { path: '/blogs', name: 'BlogList', component: BlogList },
      { path: '/blog/:id', name: 'BlogDetail', component: BlogDetail, props: true }

]

// 创建路由实例
const router = createRouter({
      history: createWebHistory(import.meta.env.BASE_URL),
      routes
})               

// 导出路由实例
export default router