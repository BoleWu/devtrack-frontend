import request from './request'

export const getDashboardData = () => {
    return request.get('/dashboard/home')
}