import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';

import styles from './CourseInfo.module.css';

import Button from '../../common/Button/Button.tsx';

import getCourseDuration from '../../helpers/getCourseDuration.ts';
import formatCreationDate from '../../helpers/formatCreationDate.ts';
import getAuthorNames from '../../helpers/getAuthorNames.ts';

import { BACK_BUTTON_TEXT } from '../../constants.ts';

export default function CourseInfo() {
  const navigate = useNavigate();

  const { courseId } = useParams<{ courseId: string }>();

  const courses = useAppSelector(state => state.courses);
  const authors = useAppSelector(state => state.authors);

  const course = courses.find(course => course.id === courseId);

  if (!course) {
    return (
      <main className={styles.main}>
        <h1 className={styles.courseInfoTitle}>404: Course not found!</h1>
        <Button className={styles.backButton} buttonText={BACK_BUTTON_TEXT} onClick={() => navigate('/courses')} />
      </main>
    )
  }

  const { id, title, description, duration, creationDate, authors: courseAuthors } = course;

  return (
    <main className={styles.main}>
      <h1 className={styles.courseInfoTitle}>{title}</h1>
      <article className={styles.courseInfoCard}>
        <h2 className={styles.courseCardHeading}>Description:</h2>
        <div className={styles.courseInfoCardContent}>
          <p className={styles.courseInfoCardDescription}>{description}</p>
          <div className={styles.courseInfoDivider}></div>
          <div className={styles.courseInfoDetails}>
            <p><b>ID: </b>{id}</p>
            <p><b>Duration: </b>{getCourseDuration(duration)}</p>
            <p><b>Created: </b>{formatCreationDate(creationDate)}</p>
            <p><b>Authors: </b>{getAuthorNames(courseAuthors, authors)}</p>
          </div>
        </div>
      </article>
      <div className={styles.backButtonContainer}>
        <Link to='/courses' data-testid="mock-link">
          <Button className={styles.backButton} buttonText={BACK_BUTTON_TEXT} />
        </Link>
      </div>
    </main>
  );
}