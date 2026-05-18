import './App.css';

import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import { useAppSelector, useAppDispatch } from './store/hooks.ts';
import { login } from './store/user/userSlice.ts';
import { setCourses } from './store/courses/coursesSlice.ts';
import { setAuthors } from './store/authors/authorsSlice.ts';
import { getCourses, getAuthors } from './services/services.ts';

import Header from './components/Header/Header.tsx';
import Courses from './components/Courses/Courses.tsx';
import EmptyCourseList from './components/EmptyCourseList/EmptyCourseList.tsx';
import CourseInfo from './components/CourseInfo/CourseInfo.tsx';
import CreateCourse from './components/CreateCourse/CreateCourse.tsx';
import Login from './components/Login/Login.tsx';
import Registration from './components/Registration/Registration.tsx';
import PrivateRoute from './components/PrivateRoute/PrivateRoute.tsx';

function App() {
  const dispatch = useAppDispatch();

  const courses = useAppSelector(state => state.courses);
  const user = useAppSelector(state => state.user);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');

    if (token && userStr) {
      dispatch(login({
        name: user.name,
        email: user.email || '',
        token: token
      }));
    }

    const loadData = async () => {
      try {
        const authorsData = await getAuthors();
        dispatch(setAuthors(authorsData));

        const coursesData = await getCourses();
        dispatch(setCourses(coursesData));
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, [dispatch]);

  const hasCourses = courses.length > 0;

  const pageContent = hasCourses && user.isAuth
    ? '/courses'
    : hasCourses
      ? '/login'
      : '/emptycourselist';

  return (
    <>
      <Header />

      <Routes>
        <Route path='/' element={<Navigate to={pageContent} replace />} />

        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration />} />

        <Route
          path="/emptycourselist"
          element={
            <PrivateRoute>
              <EmptyCourseList />
            </PrivateRoute>
          }
        />

        <Route
          path="/courses"
          element={
            <PrivateRoute>
              <Courses />
            </PrivateRoute>
          }
        />

        <Route
          path="/courses/add"
          element={
            <PrivateRoute>
              <CreateCourse />
            </PrivateRoute>
          }
        />

        <Route
          path="/courses/:courseId"
          element={
            <PrivateRoute>
              <CourseInfo />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<h1>404 - Сторінка не знайдена</h1>} />
      </Routes>
    </>
  );
}

export default App;
