import React from "react";
import WhyChoose from "./WhyChoose";
import Publications from "./Publications/Publications";
import ContactBar from "./ContactBar";
import MileStones from "./MileStones";
import ContactSection from "./GetUs";
import FAQSection from "./FAQ";
import FooterBottom from "./Footer";

export default function PageRender() {
  return (
    <div>
      <WhyChoose />
      <Publications />
      <ContactBar />
      <MileStones />
      <ContactSection />
      <FAQSection />
      <FooterBottom />
    </div>
  );
}
