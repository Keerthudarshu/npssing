import React from "react";
import PageMainTitle from "../../common/PageMainTitle";
import ClubsIntro from "./ClubsIntro";
import HeritageClub from "./HeritageClub";
import LiteraryClub from "./LiteraryClub";
import ScienceClub from "./ScienceClub";
import FineArtsClub from "./FineArtsClub";
import ArtsAndCraft from "./ArtAndCraftClub";

export default function ClubsRender() {
  return (
    <div className="bg-themeBg min-h-screen">
      <PageMainTitle key={"clubs1"} title={"Clubs"} />

      {/* Content  */}
      <div>
        <ClubsIntro />
        <HeritageClub />
        <LiteraryClub />
        <ScienceClub />
        <FineArtsClub />
        <ArtsAndCraft />
      </div>
    </div>
  );
}
