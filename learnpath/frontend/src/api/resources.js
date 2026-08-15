import api from './client'

export const publicApi = {
  getCourses: (search, category) => {
    const params = new URLSearchParams()
    if (search) params.append('search', search)
    if (category) params.append('category', category)
    const query = params.toString() ? `?${params.toString()}` : ''
    return api.get(`/public/courses${query}`)
  },
  getCourseDetail: (id) => api.get(`/public/courses/${id}`),
  getLessonsPreview: (id) => api.get(`/public/courses/${id}/lessons`),
  getInstructors: () => api.get('/public/instructors'),
  getCategories: () => api.get('/public/categories')
}

export const authApi = {
  register: (payload) => api.post('/user/register', payload),
  login: (payload) => api.post('/user/login', payload)
}

export const studentApi = {
  browseCourses: () => api.get('/student/courses'),
  enroll: (courseId) => api.post(`/student/enroll?courseId=${courseId}`),
  myEnrollments: () => api.get('/student/enrollments'),
  updateProgress: (enrollmentId, status) =>
    api.put(`/student/progress?enrollmentId=${enrollmentId}&status=${status}`),
  lessonsForCourse: (courseId) => api.get(`/student/course/${courseId}/lessons`)
}

export const instructorApi = {
  createCourse: (payload) => api.post('/instructor/course', payload),
  addLesson: (courseId, payload) => api.post(`/instructor/lesson?courseId=${courseId}`, payload),
  myCourses: () => api.get('/instructor/courses'),
  lessonsForCourse: (courseId) => api.get(`/instructor/course/${courseId}/lessons`)
}

export const adminApi = {
  allCourses: () => api.get('/admin/courses'),
  setCourseStatus: (courseId, status) =>
    api.put(`/admin/course/${courseId}?status=${status}`)
}
