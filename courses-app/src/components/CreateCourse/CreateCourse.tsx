import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { useState } from 'react';

import { addAuthor } from '@/store/authors/authorsSlice';
import { addCourse } from '@/store/courses/coursesSlice';

import styles from './CreateCourse.module.css'

import { Authors } from '../../models';

import Input from '../../common/Input/Input';
import Button from '../../common/Button/Button';
import AuthorItem from '../AuthorItem/AuthorItem';

import useForm from '../../hooks/useForm';

import getCourseDuration from '../../helpers/getCourseDuration';
import getCreationDate from '../../helpers/getCreationDate';

export default function CreateCourse() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const globalAuthors = useAppSelector(state => state.authors);

  const [authorsListAuthors, setAuthorsListAuthors] = useState<Authors[]>([]);
  const [newAuthorName, setNewAuthorName] = useState('');
  const [courseAuthors, setCourseAuthors] = useState<Authors[]>([]);
  const [newAuthorError, setNewAuthorError] = useState('');

  const handleCreateAuthor = () => {
    if (newAuthorName.trim().length <= 1) {
      setNewAuthorError('Author name should be at least 2 characters');
      return;
    }

    setNewAuthorError('');

    const newAuthor: Authors = {
      id: Date.now().toString(),
      name: newAuthorName.trim()
    };

    setAuthorsListAuthors([
      ...authorsListAuthors,
      newAuthor
    ]);

    setNewAuthorName('');
  };

  const showAuthors = (dataList: Authors[], isAdded: boolean) => {
    const emptyText = isAdded ? 'Course author list is empty' : 'Authors list is empty';

    return (dataList.length > 0 ? (
      dataList.map((author) => (
        <AuthorItem key={author.id} containerClass={styles.courseCreateAuthorsListAuthor} paragraphClass={styles.courseCreateAuthorsListParagraph} buttonClass={styles.courseCreateAuthorsListButton}
          authorId={author.id}
          authorName={author.name}
          onDelete={isAdded ? handleDeleteAuthorFromCourse : handleDeleteAuthor}
          onAdd={handleAddAuthor}
          isAdded={isAdded} />
      ))) : (<p>{emptyText}</p>))
  }

  const handleDeleteAuthor = (authorId: string) => {
    setAuthorsListAuthors(prevAuthors => (
      prevAuthors.filter(author => author.id !== authorId)
    ));
  }

  const handleDeleteAuthorFromCourse = (authorId: string) => {
    setCourseAuthors(prevAuthors => (
      prevAuthors.filter(author => author.id !== authorId)
    ));
  }

  const handleAddAuthor = (authorId: string) => {
    const authorObj = authorsListAuthors.find(author => author.id === authorId);

    if (authorObj) {

      const authorToAdd: Authors = {
        id: authorId,
        name: authorObj.name
      }

      setCourseAuthors([
        ...courseAuthors,
        authorToAdd
      ])

      handleDeleteAuthor(authorId);
    }
  }

  const showCourseDuration = (value: string) => {
    const convertedValue = +value;

    if (isNaN(convertedValue) || value.trim() === '') return '00:00 hours';

    else {
      return getCourseDuration(convertedValue);
    }
  }

const handleSaveCourse = () => {

  const authorsIds = courseAuthors.map(author => author.id);
  const dateToString = Date.now().toString();

  const newCourse = {
    id: dateToString,
    title: values.title,
    description: values.description,
    duration: Number(values.duration),
    authors: authorsIds,
    creationDate: getCreationDate(),
  };

  const existingAuthors = Array.isArray(globalAuthors) ? globalAuthors : [];
  
  courseAuthors.forEach(author => {
    const authorExists = existingAuthors.some(a => a.id === author.id);
    if (!authorExists) {
      dispatch(addAuthor(author));
    }
  });

  dispatch(addCourse(newCourse));
  navigate('/courses');
};

  const { handleChange, values, errors, handleSubmit } = useForm(handleSaveCourse);

  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d+$/.test(value)) {
      handleChange(e);
    }
  };

  return (
    <main className={styles.main}>
      <h2 className={styles.courseCreateTitle}>Course Edit/Create Page</h2>
      <form id='courseCreateForm' onSubmit={handleSubmit} className={styles.courseCreateForm}>
        <div className={styles.courseCreateFormContent}>
          <section className={styles.courseCreateUpperContent}>
            <h3>Main Info</h3>
            <Input
              id='title'
              name='title'
              className='formInput'
              labelText='Title'
              placeholderText='Input text'
              value={values.title || ''}
              error={errors.title || ''}
              isRequired={true}
              onChange={handleChange}
            />

            <Input
              id='description'
              name='description'
              className={styles.courseCreateFormInputDescription}
              labelText='Description'
              placeholderText='Input text'
              value={values.description || ''}
              error={errors.description || ''}
              isRequired={true}
              isTextArea={true}
              onChange={handleChange}
            />
          </section>
          <section className={styles.courseCreateLowerContent}>
            <h3>Duration</h3>
            <div className={styles.courseCreateDurationContainer}>
              <Input
                id='duration'
                name='duration'
                className={styles.courseCreateFormInputDetails}
                labelText='Duration'
                placeholderText='Input text'
                value={values.duration || ''}
                error={errors.duration || ''}
                isRequired={true}
                onChange={handleDurationChange}
              />
              <p className={styles.courseCreateDurationParagraph}><b>{showCourseDuration(values.duration)}</b></p>
            </div>
            <h3>Authors</h3>
            <div className={styles.courseCreateAuthorsContainer}>
              <div className={styles.courseCreateAuthorsInput}>
                <Input
                  id='newAuthor'
                  name='newAuthor'
                  className={styles.courseCreateFormInputDetails}
                  labelText='Author name'
                  placeholderText='Input text'
                  value={newAuthorName}
                  error={newAuthorError}
                  onChange={(e) => setNewAuthorName(e.target.value)}
                />

                <Button buttonType='button' className={styles.createCourseCreateAuthorButton} buttonText='CREATE AUTHOR' onClick={handleCreateAuthor} />
              </div>
              <div className={styles.courseCreateAuthorsList}>
                <h3>Course Authors</h3>
                {showAuthors(courseAuthors, true)}
              </div>
            </div>
            <h3>Authors List</h3>
            <div className={styles.courseCreateAuthorsListInteractive}>
              {showAuthors(authorsListAuthors, false)}
            </div>
          </section>
        </div>

        <div className={styles.createCourseButtonsContainer}>
          <Button buttonType='button' className={styles.createCourseButton} buttonText='CANCEL' onClick={() => { navigate(-1); }} />
          <Button buttonType='submit' className={styles.createCourseButton} buttonText='CREATE COURSE' />
        </div>
      </form>
    </main>
  );
}