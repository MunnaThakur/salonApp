import React from 'react';
import Carousels from "./carousels";
import SectionHeading from "./SectionHeading";
import ServiceCards from "./ServiceCards";
import WhyChooseUs from './WhyChooseUs';
import MembershipBanner from './MembershipBanner';
const Home = () => {
  return (
    <>
      <Carousels />
      <SectionHeading />
      <ServiceCards />
      <WhyChooseUs />
      <MembershipBanner />
    </> 
  );
}
export default Home;