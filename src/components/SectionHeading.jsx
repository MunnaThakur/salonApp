import React from 'react';
import styles from './SectionHeading.module.css';
import scissorIcon from '../assets/scissor.png';

const SectionHeading = () => {
  return (
    <div className={`container`}>
      <div className="d-flex align-items-center justify-content-center my-4">
        <div className={styles.line}></div>
        <img
          src={scissorIcon}
          alt="Scissor Icon"
          className={`${styles.icon} ${styles.flip}`}  // <-- flipped first icon
        />
        <h3 className={`mx-3 fw-bold ${styles.heading}`}>Trending Services</h3>
        <img
          src={scissorIcon}
          alt="Scissor Icon"
          className={styles.icon} // normal second icon
        />
        <div className={styles.line}></div>
      </div>
    </div>
  );
};

export default SectionHeading;
