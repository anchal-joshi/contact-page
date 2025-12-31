import styles from './Navigation.module.css'

const NavigationBar = () => {

  return (
    <nav className={`${styles.navigation} container`}>
        <div className='logo'>
            <img src="logo.png" alt="Logo" />
        </div>

        <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact Us</li>
        </ul>
    </nav>
  )
}

export default NavigationBar