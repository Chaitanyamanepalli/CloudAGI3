import React from 'react';
import {
  Header,
  Hero,
  Problem,
  Approach,
  Services,
  UseCases,
  Process,
  Timeline,
  Stats,
  Testimonials,
  TechStack,
  ContactCTA,
  Footer,
} from './landing';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Approach />
        <Services />
        <UseCases />
        <Process />
        <Timeline />
        <Stats />
        <Testimonials />
        <TechStack />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
