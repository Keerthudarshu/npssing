import React from "react";
import RightRender from "../../common/RightRender";

export default function LiteraryClub() {
  const MainTitle = "Literary Club";
  const Images = [
     "/assets/clubs/literary-club/literaryclub1.jpeg",
      "/assets/clubs/literary-club/literaryclub2.jpeg",
       "/assets/clubs/literary-club/literaryclub3.jpeg",
       "/assets/clubs/literary-club/literaryclub4.jpeg",
       "/assets/clubs/literary-club/literaryclub5.jpeg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765194435/Literary_club_1_ytft20.jpg",
  ];
  const Paragraphs = [
    "This club nurtures a passion for reading, writing, and storytelling through engaging book discussions, creative writing exercises, and literary events. Students sharpen their communication skills, foster creativity, and enhance critical thinking, encouraging free expression and a deeper understanding of language and literature.",
  ];
  return (
    <>
      <RightRender
        key={MainTitle}
        mainTitle={MainTitle}
        pargraphs={Paragraphs}
        images={Images}
      />
    </>
  );
}
