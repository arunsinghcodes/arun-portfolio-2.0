"use client";

import { MotionConfig } from "motion/react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import TechStackSection from "./TechStackSection";
import ExperienceSection from "./ExperienceSection";
import ProjectsSection from "./ProjectsSection";
import AiSection from "./AiSection";
import EngineeringSection from "./EngineeringSection";
import EducationAndContact from "./EducationAndContact";

export default function Portfolio({
  hasProfilePhoto = false,
}: {
  hasProfilePhoto?: boolean;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <div className="cosmic-backdrop" aria-hidden="true" />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection hasProfilePhoto={hasProfilePhoto} />
          <TechStackSection />
          <ExperienceSection />
          <ProjectsSection />
          <AiSection />
          <EngineeringSection />
          <EducationAndContact />
        </main>
      </div>
    </MotionConfig>
  );
}
