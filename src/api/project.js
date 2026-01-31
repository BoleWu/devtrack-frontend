import request from './request'

export const getProjectList = () => {
  return request.get('/project')
}
