import styles from './LogIn.module.css';

export async function getServerSideProps() {
  return { props: { message: 'hello' } };
}

interface IProps { message: string }
export default function NewArticle(props: IProps) {
  return <div className={styles.mainContainer}>
    {/* <div className={styles.leftPanel}>
    </div>
    <div className={styles.rightPanel}> */}
    <div className={styles.loginContainer}>
      <div className={styles.row}><label className={styles.title}>Login to System</label></div>
      <div className={styles.row}>
        <label className={styles.caption}>Email:</label>
        <input
          className={styles.textBox}
          type='text'
          name='txtEmail'
          value={'value'}
        />
      </div>
      <div className={styles.row}>
        <label className={styles.caption}>Password:</label>
        <input
          className={styles.textBox}
          type='password'
          name='txtEmail'
          value={'value'}
        />
      </div>
      <div className={styles.row}>
        <button className={styles.btnLogin}>Login</button>
      </div>
    </div>
    {/* </div> */}
  </div>
}

