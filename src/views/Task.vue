<template>
    <h2>任务列表</h2>
    <el-table :data="list">
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="status" label="状态" />
        <el-table-column prop="priority" label="优先级" />
    </el-table>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getTaskList } from '../api/task'

const list = ref([])

onMounted(async () => {
    const res = await getTaskList()
    list.value = res.data
})
</script>
