import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';

import useForm from '../../hooks/useForm';

import styles from '../Authentication.module.css';

import Button from '../../common/Button/Button';
import Input from '../../common/Input/Input';

import { sendHttpRequest } from '../../helpers/sendHttpRequest';

export default function Registration() {

  const navigate = useNavigate();
  const [_, setRegistrationError] = useState('');

  const handleRegistrationSubmit = async () => {
    setRegistrationError('');

    console.log('Data to be sent: ', values);
    console.log('Data structure:', JSON.stringify(values, null, 2));

    try {
      const response = await sendHttpRequest('http://localhost:4000/register', 'POST', values);
      
      console.log('Registration successfull: ', response);

      navigate('/login');
    } catch(error: any) {
      console.error('Registration failed: ', error);

      if (error.details) {
        console.error('Error details:', error.details);
        setRegistrationError(error.details.result || 'Registration failed. Please try again.');
      } else if (error.message) {
        setRegistrationError(error.message);
      } else {
        setRegistrationError('Registration failed. Please check your data and try again.');
      }
    }
  };

  const { handleChange, values, errors, handleSubmit } = useForm(handleRegistrationSubmit);

  return (
    <main className={styles.main}>
      <h3 className={styles.authenticationHeading}>Registration</h3>
      <form onSubmit={handleSubmit} className={styles.authenticationForm}>
        <Input
          id='name'
          name='name'
          className='formInput'
          labelText='Name'
          placeholderText='Enter name'
          value={values.name || ''}
          error={errors.name || ''}
          isRequired={true}
          onChange={handleChange}
        />

        <Input
          id='email'
          name='email'
          className='formInput'
          labelText='Email'
          placeholderText='Enter email'
          value={values.email || ''}
          error={errors.email || ''}
          isRequired={true}
          onChange={handleChange}
        />

        <Input
          id='password'
          name='password'
          className='formInput'
          labelText='Password'
          placeholderText='Enter password'
          value={values.password || ''}
          error={errors.password || ''}
          isRequired={true}
          onChange={handleChange}
        />

        <Button buttonText='REGISTER' className={styles.authenticationButton} />

        <p className={styles.linkParagraph}>If you have an account you may
          <Link to='/login' data-testid="mock-link"><b>Login</b></Link>
        </p>
      </form>
    </main>
  );
}