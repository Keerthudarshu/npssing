import React from "react";
import LeftRender from "../../common/LeftRender";

export default function HeritageClub() {
  const MainTitle = "Heritage Club";
  const Paragraphs = [
    "This club serves as a gateway to the past, allowing students to delve into the cultural and historical richness of our country and world. Through activities focused on traditions, art, and history, students develop an appreciation for diverse cultures and heritage.",
  ];
  const images = [
    "/assets/heritage/heritage1.jpeg",
    "/assets/heritage/heritage2.jpeg",
    "/assets/heritage/heritage3.jpeg",
    "/assets/heritage/heritage4.jpeg",
    "/assets/heritage/heritage5.jpeg",
    "/assets/heritage/heritage6.jpeg",
    "/assets/heritage/heritage7.jpeg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194203/heritage_imgn5_t6q96h.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194203/heritage_imgn2_cjgdy7.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194203/heritage_imgn4_miwlna.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194204/heritage_imgn3_ru6och.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194203/heritage_imgn1_ayzhmy.jpg",
  ];
  return (
    <>
      <LeftRender
        key={MainTitle}
        mainTitle={MainTitle}
        pargraphs={Paragraphs}
        images={images}
      />
    </>
  );
}
