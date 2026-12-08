import React from "react";
import RightRender from "../../common/RightRender";

export default function FineArtsClub() {
  const MainTitle = "Fine Arts Club";
  const Paragraphs = [
    "Students in the Fine Arts Club explore their artistic talents through painting, drawing, craftwork, and sculpting. This club provides a platform for self-expression, instilling confidence in students to pursue their artistic passions.",
  ];
  const Images = [
    "/assets/clubs/fine-arts/fineartsclub1.jpeg",
    "/assets/clubs/fine-arts/fineartsclub3.jpeg",
    "/assets/clubs/fine-arts/fineartsclub4.jpeg",
    "/assets/clubs/fine-arts/fineartsclub6.jpeg",
    "/assets/clubs/fine-arts/fineartsclub8.jpeg",
    "/assets/clubs/fine-arts/fineartsclub10.jpeg",
    "/assets/clubs/fine-arts/fineartsclub11.jpeg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765195154/fineart_imgn1_rrp3ll.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765195154/art_img4_wviyyl.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765195154/art_img6_epkjgu.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765195154/art_img1_how1rb.png",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765195155/fineart_imgn2_kl1pxr.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765195154/fineart_imgn3_dwegnt.jpg",
    // "https://res.cloudinary.com/djwbvokes/image/upload/v1765195156/art_img2_ncysly.png",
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
