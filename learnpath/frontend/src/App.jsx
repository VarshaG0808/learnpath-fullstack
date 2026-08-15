import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'

import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegistrationPage from './pages/RegistrationPage'
import CourseListPage from './pages/CourseListPage'
import EnrollmentPage from './pages/EnrollmentPage'
import CreateCoursePage from './pages/CreateCoursePage'
import MyCoursesPage from './pages/MyCoursesPage'
import AddLessonForm from './pages/AddLessonForm'
import AdminCoursesPage from './pages/AdminCoursesPage'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />

        <Route
          path="/courses"
          element={
            <PrivateRoute roles={['STUDENT']}>
              <CourseListPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/my-learning"
          element={
            <PrivateRoute roles={['STUDENT']}>
              <EnrollmentPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/instructor/new-course"
          element={
            <PrivateRoute roles={['INSTRUCTOR']}>
              <CreateCoursePage />
            </PrivateRoute>
          }
        />
        <Route
          path="/instructor/courses"
          element={
            <PrivateRoute roles={['INSTRUCTOR']}>
              <MyCoursesPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/instructor/courses/:courseId"
          element={
            <PrivateRoute roles={['INSTRUCTOR']}>
              <AddLessonForm />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/courses"
          element={
            <PrivateRoute roles={['ADMIN']}>
              <AdminCoursesPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </AuthProvider>
  )
}
