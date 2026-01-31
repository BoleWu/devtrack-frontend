<template>
  <el-form style="width:300px;margin:150px auto">
    <h2 style="text-align:center">DevTrack 登录</h2>
    <el-input v-model="form.username" placeholder="用户名" />
    <el-input v-model="form.password" type="password" placeholder="密码" />
    <el-button type="primary" @click="login" style="width:100%">登录</el-button>
  </el-form>
</template>

<script setup>
import { reactive } from 'vue'
import { loginApi } from '../api/auth'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  username: '',
  password: ''
})

const login = async () => {
  try {
    console.log('Attempting login with:', form)
    const res = await loginApi(form)
    console.log('Full login response:', res)
    console.log('Response data:', res.data)
    
    // 检查多种可能的token位置
    let token = null
    if(res.data && res.data.token) {
      token = res.data.token
    } else if(res.data && res.data.data && res.data.data.token) {
      token = res.data.data.token
    } else if(res.data && typeof res.data === 'string') {
      // 如果返回的是字符串形式的token
      token = res.data
    }
    
    if(token) {
      localStorage.setItem('token', token)
      console.log('Token stored:', localStorage.getItem('token'))
      console.log('Navigating to dashboard...')
      await router.push('/dashboard')
      console.log('Navigation completed')
    } else {
      console.error('No token received from server. Available data:', res.data)
    }
  } catch (error) {
    console.error('Login failed:', error)
  }
}
</script>
