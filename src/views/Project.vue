<template>
    <h2>项目列表</h2>
    <el-table :data="list">
        <el-table-column prop="name" label="项目名" />
        <el-table-column prop="status" label="状态" />
    </el-table>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getProjectList } from '../api/project'

const list = ref([])

onMounted(async () => {
    const res = await getProjectList()
    list.value = res.data
})
</script>
