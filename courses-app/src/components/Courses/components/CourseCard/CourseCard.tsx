import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/store/hooks.ts';
import { deleteCourse } from '@/store/courses/coursesSlice.ts';

import styles from './CourseCard.module.css';

import Button from '../../../../common/Button/Button.tsx';

import getCourseDuration from '../../../../helpers/getCourseDuration.ts';
import formatCreationDate from '../../../../helpers/formatCreationDate.ts';
import getAuthorNames from '../../../../helpers/getAuthorNames.ts';

import { SHOW_COURSE_TEXT } from '../../../../constants.ts';

type Author = {
  id: string;
  name: string;
};

type CourseCardProps = {
  id: string,
  title: string,
  description: string,
  creationDate: string,
  duration: number,
  authors: string[],
  authorsList?: Author[]
};

export default function CourseCard({ id, title, description, creationDate, duration, authors, authorsList }: CourseCardProps) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleDeleteCourse = (courseId: string) => {
    try {
      dispatch(deleteCourse(courseId));
      navigate('/');
    } catch {
      throw new Error('Error!');
    }

  };

  return (
    <article className={styles.courseCard}>
      <h2>{title}</h2>
      <div className={styles.courseCardContent}>
        <p className={styles.courseCardDescription}>{description}</p>
        <div className={styles.courseCardInfo}>
          <div>
            <p className={styles.courseCardAuthors}><b>Authors: </b>{getAuthorNames(authors, authorsList)}</p>
            <p><b>Duration: </b>{getCourseDuration(duration)}</p>
            <p><b>Created: </b>{formatCreationDate(creationDate)}</p>
          </div>

          <div className={styles.courseCardButtons}>
            <Button className={styles.courseCardButton} buttonText={SHOW_COURSE_TEXT} onClick={() => navigate(`/courses/${id}`)} />
            <Button className={styles.courseCardButton} buttonIcon='delete-icon-big.png' onClick={() => handleDeleteCourse(id)} />
            <Button className={styles.courseCardButton} buttonIcon='edit-icon.png' />
          </div>
        </div>
      </div>
    </article>
  )
}