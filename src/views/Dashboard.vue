<template>
    <div>
        <h2>DevTrack 控制台</h2>
        <div v-if="dashboardData">
            <p>欢迎回来，{{ dashboardData.userName }}!</p>
            <div class="stats">
                <div class="stat-item">
                    <h3>{{ dashboardData.projectCount }}</h3>
                    <p>项目总数</p>
                </div>
                <div class="stat-item">
                    <h3>{{ dashboardData.taskCount }}</h3>
                    <p>任务总数</p>
                </div>
                <div class="stat-item">
                    <h3>{{ dashboardData.pendingTasks }}</h3>
                    <p>待处理任务</p>
                </div>
            </div>
        </div>
        <el-button @click="$router.push('/project')">项目管理</el-button>
        <el-button @click="$router.push('/task')">任务管理</el-button>
        <el-button type="danger" @click="logout">退出</el-button>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getDashboardData } from '../api/dashboard'

const dashboardData = ref(null)

const loadDashboardData = async () => {
    try {
        console.log('Attempting to fetch dashboard data...')
        const token = localStorage.getItem('token')
        console.log('Token in localStorage:', token)
        
        if (!token) {
            console.error('No token found, redirecting to login')
            location.href = '/login'
            return
        }
        
        // 获取仪表板数据
        const response = await getDashboardData()
        console.log('Dashboard response:', response)
        
        // 处理数据
        dashboardData.value = response.data
    } catch (error) {
        console.error('获取仪表板数据失败:', error)
        console.log('Error details:', error.response || error.message)
        
        // 检查是否是 403 错误，如果是则重定向到登录页
        if (error.response && error.response.status === 403) {
            console.error('Token invalid or expired, redirecting to login')
            // localStorage.removeItem('token')
            // location.href = '/login'
        }
    }
}

onMounted(() => {
    loadDashboardData()
})

const logout = () => {
    localStorage.removeItem('token')
    location.href = '/login'
}
</script>

<style scoped>
.stats {
    display: flex;
    gap: 20px;
    margin: 20px 0;
}
.stat-item {
    border: 1px solid #e4e7ed;
    border-radius: 4px;
    padding: 15px;
    min-width: 120px;
    text-align: center;
}
.stat-item h3 {
    margin: 0 0 5px 0;
    font-size: 2em;
    color: #409eff;
}
</style>
