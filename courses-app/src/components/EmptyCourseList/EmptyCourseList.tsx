import { useNavigate } from 'react-router-dom';

import styles from './EmptyCourseList.module.css';

import Button from '../../common/Button/Button.tsx';

export default function EmptyCourseList() {
  const navigate = useNavigate();

  return (
    <main className={styles.main}>
      <section className={styles.emptyCourseList}>
        <h1>Course List is Empty</h1>
        <p>Please use "Add New Course" button to add your first course</p>
        <Button className={styles.addCourseButton} buttonText='ADD NEW COURSE' onClick={() => { navigate('/courses/add') }} />
      </section>
    </main>
  )
}