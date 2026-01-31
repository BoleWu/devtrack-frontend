import request from './request'

export const getTaskList = () => {
    return request.get('/task')
}
