import axios from 'axios'

const service = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
    timeout: 5000
})

service.interceptors.request.use(config => {
    console.log(import.meta.env.VITE_API_BASE_URL);
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    console.log('Request config:', config)
    return config
})

// 响应拦截器
service.interceptors.response.use(
    response => {
        return response
    },
    error => {
        if (error.response && error.response.status === 403) {
            console.error('Received 403 error, clearing token and redirecting to login')
            // localStorage.removeItem('token')
            // window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export default service
