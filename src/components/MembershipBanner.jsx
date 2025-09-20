import React from 'react';
import styles from './MembershipBanner.module.css'; // Import your CSS module
import modelImage from '../assets/model.jpg'; // Replace with your image

const MembershipBanner = () => {
  return (
    <section className={`${styles.membershipBanner} py-5`}>
      <div className="container">
        <div className="row align-items-center">

          {/* Left side text + offers */}
          <div className="col-lg-8 text-center text-lg-start mb-4 mb-lg-0">
            <h2 className={styles.title}>SUNDARAM LOOKS EXCLUSIVE</h2>
            <h5 className={styles.subTitle}>ELITE MEMBERSHIP PROGRAM</h5>

            <div className="row mt-4 g-3">
              <div className="col-4">
                <div className={styles.offerCard}>
                  <div className={styles.icon}>🎉</div>
                  <h4>FLAT 20%</h4>
                  <p>DISCOUNT ON SERVICES</p>
                </div>
              </div>
              <div className="col-4">
                <div className={styles.offerCard}>
                  <div className={styles.icon}>💄</div>
                  <h4>FLAT 5%</h4>
                  <p>DISCOUNT ON PRODUCTS</p>
                </div>
              </div>
              <div className="col-4">
                <div className={styles.offerCard}>
                  <div className={styles.icon}>🎁</div>
                  <h4>3000</h4>
                  <p>7 COMPLIMENTARY SERVICES</p>
                </div>
              </div>
            </div>
            <a href='#' style={{ fontSize: "12px", color:"gray" }} className="ml-10 pt-2">T&C APPLY*</a>
            <button className={`btn ${styles.joinBtn} mt-4 d-flex  justify-content-center`}>BECOME MEMBER</button>
          </div>

          {/* Right side model image */}
          <div className="col-lg-4 text-center">
            <img src={modelImage} alt="membership model" className="img-fluid w-100" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default MembershipBanner;
