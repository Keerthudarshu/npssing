import React from "react";
import LeftRender from "../../common/LeftRender";

export default function ScienceClub() {
  const MainTitle = "Science Club";
  const Paragraphs = [
    "Students in this club engage in hands-on experiments, stimulating discussions, and science projects. Beyond fostering curiosity, the club nurtures problem-solving abilities and teamwork, potentially igniting an interest in future careers in Science and technology",
  ];
  const Images = [
    "/assets/clubs/science-club/scienceclub1.jpeg",
    "/assets/clubs/science-club/scienceclub2.jpeg"
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194657/science_img5_smu9fl.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194657/science_img3_k7yinn.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194659/science_img6_ikpceh.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194658/science_img4_uiabwb.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194658/science_img2_xb5uzn.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194657/science_img1_vrclva.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194658/science_img7_mnjfsq.jpg",

  ];
  return (
    <>
      <LeftRender
        key={MainTitle}
        mainTitle={MainTitle}
        images={Images}
        pargraphs={Paragraphs}
      />
    </>
  );
}
