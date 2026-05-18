import styles from './Courses.module.css';

import { useAppSelector } from '@/store/hooks';

import OptionsPanel from './components/OptionsPanel/OptionsPanel.tsx';
import CourseCard from './components/CourseCard/CourseCard.tsx';

export default function Courses() {
  const courses = useAppSelector(state => state.courses);
  const authors = useAppSelector(state => state.authors);
  
  const isCourses = courses.length > 0;
  
  return (
    <main className={styles.main}>
      {isCourses && (<OptionsPanel/>)} 
      {courses.map(course => (
        <CourseCard
          key={course.id}
          id={course.id}
          title={course.title}
          description={course.description}
          creationDate={course.creationDate}
          duration={course.duration}
          authors={course.authors}
          authorsList={authors}
        />
      ))}
    </main>
  )
}