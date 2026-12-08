"use client";

import ContactBar from "../../ContactBar";
import ContactSection from "../../GetUs";
import Intro from "../../Intro";
import AdmissionProcess from "../../Admission/AdmissionProcess";
import Publications from "../../Publications/Publications";
import WhyChoose from "../../WhyChoose";
import AcademicCalendar from "./AcademicCalendar";
import ChairmanMessage from "./ChairmanMessage";
import HomeVideo from "./HomeVideo";
import ToppersSection from "./Congratulations";
import ConnectWithUs from "./ConnectWithUs";
import FooterForHome from "./FooterForHome";

export default function RenderHome() {
  return (
    <div>
      <Intro NavNum={2} />
      <HomeVideo />
      <ChairmanMessage />
      <AcademicCalendar />
      <WhyChoose />
      <Publications />
      <ToppersSection />
      <ContactBar />
      <AdmissionProcess />
      <ContactSection />
      <ConnectWithUs />
      <FooterForHome />
    </div>
  );
}
