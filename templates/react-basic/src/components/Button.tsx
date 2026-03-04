import styles from './Button.module.css'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement>

export const Button = ({ children, ...props }: Props) => (
  <button
    {...props}
    className={styles.primaryButton} 
  >
    {children}
  </button>
)