import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './Header.module.scss';

const Header: React.FC = () => {
  return (
    <motion.header
      className={styles.header}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <NavLink to="/" className={styles.logoLink}>
          Habit Tracker
        </NavLink>
      </motion.div>
      <nav className={styles.nav}>
        <NavLink to="/" className={styles.navLink}>
          Главная
        </NavLink>
        <NavLink to="/habits" className={styles.navLink}>
          Привычки
        </NavLink>
        <NavLink to="/stats" className={styles.navLink}>
          Статистика
        </NavLink>
      </nav>
    </motion.header>
  );
};

export default Header;

