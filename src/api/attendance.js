import client from './client'

export const getAttendance = async (employeeId = null) => {
  const url = employeeId 
    ? `/api/attendance/employee/${employeeId}`
    : '/api/attendance'
  const response = await client.get(url)
  return response.data
}

export const createAttendance = async (attendanceData) => {
  const response = await client.post('/api/attendance', attendanceData)
  return response.data
}

export const getStats = async () => {
  const response = await client.get('/api/stats')
  return response.data
}

