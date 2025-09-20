import React from 'react';

const FacilityCard = ({ icon, title, description }) => {
  return (
    <div className="card shadow-sm p-3 mb-4 bg-white rounded text-center border-0">
      <div className="mb-3" style={{ fontSize: '40px' }}>{icon}</div>
      <h5 className="fw-bold">{title}</h5>
      <p>{description}</p>
    </div>
  );
};

export default FacilityCard;
