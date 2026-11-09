import axios from 'axios'

// 模拟商品和博客数据接口
const request = axios.create({
  baseURL: './mock', // 本地Mock目录
  timeout: 5000
})

// 获取商品列表
export const getProductList = () => request.get('/products.json')
// 获取商品详情
export const getProductDetail = (id) => request.get(`/product${id}.json`)
// 获取博客列表
export const getBlogList = () => request.get('/blogs.json')
// 获取博客详情
export const getBlogDetail = (id) => request.get(`/blog${id}.json`)

export default request