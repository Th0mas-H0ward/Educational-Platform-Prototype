import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { login } from '@/store/user/userSlice';

import useForm from '../../hooks/useForm';

import styles from '../Authentication.module.css'

import Button from '../../common/Button/Button';
import Input from '../../common/Input/Input';

import { sendHttpRequest } from '../../helpers/sendHttpRequest';

type LoginResponse = {
  successful: boolean,
  result: string,
  user: {
    name: string,
    email: string,
  }
}

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [loginError, setLoginError] = useState('');

  const handleLoginSubmit = async () => {
    setLoginError('');

    console.log('Data to be sent: ', values);

    try {
      const response = await sendHttpRequest<LoginResponse>('http://localhost:4000/login', 'POST', values);

      let token = response.result;
      if (token.startsWith('Bearer ')) {
        token = token.substring(7);
      }
      const name = response.user.name;

      const email = values.email;

      console.log('Login successfull. Token recieved: ', token);

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ name, email }));

      console.log('🔍 Saved to localStorage:', localStorage.getItem('user'));

      dispatch(login({
        name: name,
        email: email,
        token: token,
      }))

      navigate('/courses');

    } catch (error: any) {
      console.error('Login attempt failed: ', error);
      setLoginError(error.details.result);
    }
  };

  const { handleChange, values, errors, handleSubmit } = useForm(handleLoginSubmit);

  return (
    <main className={styles.main}>
      <h3 className={styles.authenticationHeading}>Login</h3>
      <form onSubmit={handleSubmit} className={styles.authenticationForm}>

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

        <Button buttonText='LOGIN' className={styles.authenticationButton} />

        <p className={styles.linkParagraph}>If you don't have an account you may{' '}
          <Link to='/registration' data-testid="mock-link">Registration</Link>
        </p>
        {loginError && (
          <p className={styles.errorMessage}>Login failed: {loginError}</p>
        )}
      </form>
    </main>
  )
}