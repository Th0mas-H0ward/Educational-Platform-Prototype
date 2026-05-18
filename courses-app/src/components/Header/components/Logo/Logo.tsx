import styles from '../../Header.module.css';

export default function Logo() {
  return (
    <div className={styles.logoContainer}>
      <img src="/src/assets/logo.png" alt="logo" />
    </div>
  )
}