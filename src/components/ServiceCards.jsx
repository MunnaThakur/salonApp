import React from 'react';
import styles from './ServiceCard.module.css';
import service1 from '../assets/facial.jpg';
import service2 from '../assets/hairSpa.jpg';
import service3 from '../assets/highlights.jpg';
import service4 from '../assets/headMassage.jpg';
import service5 from '../assets/hairCut.jpg';
import service6 from '../assets/BeardCut.jpg';

const services = [
  { img: service1, title: 'FACIAL'},
  { img: service2, title: 'HAIR SPA'},
  { img: service3, title: 'HIGH LIGHTS'},
  { img: service4, title: 'MASSAGE'},
  { img: service5, title: 'HAIR CUT'},
  { img: service6, title: 'BEARD CUT'},
];

const ServiceCards = () => {
  return (
    <div className="container my-5">
      <div className="row g-4 justify-content-center">
        {services.map((service, index) => (
          <div key={index} className="col-6 col-sm-4 col-md-3 col-lg-2">
            <div className={styles.cardContainer}>
              <div className={styles.imageWrapper}>
                <img src={service.img} alt={service.title} />
              </div>
              <div className={styles.title}>{service.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceCards;
