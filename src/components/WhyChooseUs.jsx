import React from 'react';
import FacilityCard from '../components/FacilityCard.jsx';
import styles from './WhyChooseUs.module.css'; // import your custom styles
import centerImage from '../assets/centerImage.jpg';

const WhyChooseUs = () => {
  return (
    <section className={`${styles.whySection} py-5`}>
      <div className="container text-center">
        <h2 className="fw-bold mb-3">Why Choose <span className={`${styles.textHighlight}`}>Sundaram Looks?</span></h2>
        <p className="text-muted mb-5">Choose our salon for an exceptional experience and a commitment to exceeding your expectations.</p>

        <div className="row align-items-center">
          {/* Left side cards */}
          <div className={`col-lg-4 ${styles.leftHoverCards}`}>
            <FacilityCard icon="💇‍♀️" title="Trained, Verified Beauticians" description="Top-notch service by certified professionals." />
            <FacilityCard icon="🏅" title="Best Brands" description="Experience luxury with the best beauty brands." />
            <FacilityCard icon="🧹" title="Mess Free Services" description="Enjoy hassle-free, pampered services." />
          </div>

          {/* Center image */}
          <div className="col-lg-4 mb-4">
            <img src={centerImage} alt="Salon Service" className="img-fluid rounded-circle centerImage" />
          </div>

          {/* Right side cards */}
          <div className={`col-lg-4 ${styles.rightHoverCards}`}>
            <FacilityCard icon="🧴" title="Safe and Hygienic" description="Safe, clean environment for all treatments." />
            <FacilityCard icon="📅" title="Schedule Services Easily" description="Effortless booking through our system." />
            <FacilityCard icon="🎁" title="Incredible Offers" description="Exclusive offers for every visit." />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
