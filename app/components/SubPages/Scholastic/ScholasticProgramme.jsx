"use client";
import React from "react";

export default function ScholasticProgramme() {
  return (
    <div className="bg-themeBg py-16 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto bg-white rounded-[2rem] shadow-sm p-8 md:p-12 flex flex-col justify-start gap-6">
        <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold">
          Scholastic Programme
        </h3>

        <div className="flex flex-col gap-4 text-[#0D1D85] text-sm md:text-[1rem] leading-relaxed text-justify font-medium opacity-90">
          <p> 
            Teaching students how to learn is just as important as teaching them
            what to learn. We encourage our students to think for themselves,
            ask questions and pursue their interests through independent reading
            and research.
          </p>
          <p>
            The curriculum is regularly updated to stimulate students’ interests
            and gain the knowledge they need to compete in the fast-changing
            21st century global world. Teachers strive to make the classes as
            interactive as possible and use different methods to get the best
            out of each student. Collaborative learning is incorporated into
            lessons so students can share ideas and learn with and from each
            other.
          </p>
          <p>
            Students are engaged in experiential learning through a variety of
            resources. Visual Arts, Music, Drama and Physical Education are
            additional curricular offerings to all students. There are also many
            enrichment activities including outbound trips and exchanges with
            other schools.
          </p>
        </div>
      </div>
    </div>
  );
}