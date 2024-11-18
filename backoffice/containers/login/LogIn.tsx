import { useState } from 'react';
import Router from 'next/router';
import styles from './LogIn.module.css';

import getConfig from 'next/config';
const { publicRuntimeConfig } = getConfig();

export async function getServerSideProps() {
  return { props: { message: 'hello' } };
}

interface IProps { message: string }
export default function NewArticle(props: IProps) {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // document.cookie = `token=${token}; path=/; max-age=3600;`;
    const url: string = publicRuntimeConfig.NEXT_PUBLIC_ApiDomain + 'api/v1/dashboard/login';
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (response.status === 400) {
      setError('Incorrect Login Information.')
    }
    else if (response.status === 401) {
      // login failed
      setError(data.msg)
    }
    else {

      document.cookie = `token=${data.token}; path=/; max-age=3600;`;
      Router.push('/');
    }
  };

  return <div className={styles.mainContainer}>
    <form className={styles.loginContainer} onSubmit={handleLogin}>
      <div className={styles.row}><label className={styles.title}>Login to System</label></div>
      <div className={styles.row}>
        <label className={styles.caption}>Email:</label>
        <input
          className={styles.textBox}
          type='text'
          name='txtEmail'
          placeholder='Email Address'
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
            setEmail(event.target.value)
          }}
          value={email}
        />
      </div>
      <div className={styles.row}>
        <label className={styles.caption}>Password:</label>
        <input
          className={styles.textBox}
          type='password'
          name='txtEmail'
          placeholder='Password'
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
            setPassword(event.target.value)
          }}
          value={password}
        />
      </div>

      <div className={styles.row}>
        <label className={styles.errorMessage}>{error}</label>

      </div>      <div className={styles.row}>
        <button className={styles.btnLogin}>Login</button>
      </div>
    </form>
  </div>
}

