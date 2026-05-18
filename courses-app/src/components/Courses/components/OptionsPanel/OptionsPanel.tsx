import { useNavigate } from 'react-router-dom';

import styles from './OptionsPanel.module.css';

import Button from '../../../../common/Button/Button.tsx';

import { SEARCH_BUTTON_TEXT, SEARCH_PLACEHOLDER_TEXT, ADD_NEW_COURSE_BUTTON_TEXT } from '../../../../constants.ts';

export default function OptionsPanel() {
  const navigate = useNavigate();
  
  return (
    <section className={styles.optionsPanel}>
      <div className={styles.searchControls}>
        <label htmlFor='search-input' className='visually-hidden'>Search</label>
        <input id='search-input' type='text' placeholder={SEARCH_PLACEHOLDER_TEXT} />
        <Button className={styles.searchButton} buttonText={SEARCH_BUTTON_TEXT}/>
      </div>

      <Button className={styles.addCourseButton} buttonText={ADD_NEW_COURSE_BUTTON_TEXT} onClick={() => {navigate('/courses/add')}}/> 
    </section>
  );
}