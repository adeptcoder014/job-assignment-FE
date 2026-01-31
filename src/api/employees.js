import client from './client'

export const getEmployees = async () => {
  const response = await client.get('/api/employees')
  return response.data
}

export const createEmployee = async (employeeData) => {
  const response = await client.post('/api/employees', employeeData)
  return response.data
}

export const deleteEmployee = async (id) => {
  await client.delete(`/api/employees/${id}`)
}

export const getEmployee = async (id) => {
  const response = await client.get(`/api/employees/${id}`)
  return response.data
}

