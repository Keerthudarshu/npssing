"use client";
import React from "react";

export default function Leadership() {
  return (
    <div className="bg-themeBg min-h-screen">
      {/* --- Header --- */}
      <div className="bg-themeOrangeColor relative py-8">
        {/* --- Background Pattern --- */}
        <div
          className="absolute inset-0 z-0 opacity-80"
          style={{
            backgroundImage: "url('/assets/testibg.png')",
            backgroundRepeat: "repeat",
            backgroundSize: "400px",
            backgroundPosition: "top left",
          }}
        />

        <h2 className="text-[#0D1D85] text-3xl md:text-4xl underline underline-offset-8 decoration-2 z-10 relative font-bold text-center">
          Leadership
        </h2>
      </div>

      {/* --- Content Section --- */}
      <div className="py-16 px-4 md:px-10 font-sans max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* --- Card 1: Dr. K. P. Gopalkrishna (Text Left, Image Right) --- */}
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm flex flex-col lg:flex-row gap-8 md:gap-12 items-start">
          {/* Text Content */}
          <div className="w-full lg:w-2/3 flex flex-col gap-4 text-[#0D1D85] order-2 lg:order-1">
            <div>
              <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold mb-1">
                Dr. K. P. Gopalkrishna
              </h3>
              <p className="font-bold text-sm md:text-base opacity-90">
                Chairman, NPS Group of Institutions, NAFL and TISB
              </p>
            </div>
            
            <div className="text-sm md:text-[15px] leading-relaxed text-justify flex flex-col gap-4">
              <p>
                Few things have greater importance to parents than the education of
                their children. Every parent looks for academic excellence, good
                values, and discipline for their children. Choosing the right
                school for them is therefore a crucial decision.
              </p>
              <p>
                NPS provides high standards for educational excellence to their
                students. We stimulate creativity and develop problem-solving
                capability in each student. As a family oriented school, we
                believe that partnership between the family and school is the
                foundation of a student’s fulfillment and success in later life.
              </p>
              <p>
                All the dynamic institutions in the world today look forward to
                introducing and affecting a creative approach in educational
                curriculum. Teachers play a major role in implementing and
                supporting the students to gain competence in their efforts.
              </p>
              <p>
                Our objective at NPS is to provide a happy, balanced and
                challenging environment where our students have the opportunity to
                fulfill their individual talents and goals. In parallel, we
                provide a wide range of cultural, sporting and co-curricular
                activities and a chance to exercise leadership in a sensible and
                respectful environment.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="w-full lg:w-1/3 flex-shrink-0 order-1 lg:order-2">
            <img
              src="https://res.cloudinary.com/deql01hyd/image/upload/v1790515533/1P6A2859-683x1024.jpg"
              alt="Dr. K. P. Gopalkrishna"
              className="w-full h-auto object-cover rounded-xl shadow-md aspect-[3/4] lg:aspect-auto"
            />
          </div>
        </div>

        {/* --- Card 2: Dr. Santhamma Gopalkrishna (Image Left, Text Right) --- */}
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm flex flex-col lg:flex-row gap-8 md:gap-12 items-start">
          
          {/* Image */}
          <div className="w-full lg:w-1/3 flex-shrink-0 order-1">
            <img
              src="https://res.cloudinary.com/deql01hyd/image/upload/v1790515620/dr-santhamma-gopalkrishna.jpg"
              alt="Dr. Santhamma Gopalkrishna"
              className="w-full h-auto object-cover rounded-xl shadow-md aspect-[3/4] lg:aspect-auto"
            />
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-2/3 flex flex-col gap-4 text-[#0D1D85] order-2">
            <div>
              <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold mb-1">
                Dr. Santhamma Gopalkrishna
              </h3>
              <p className="font-bold text-sm md:text-base opacity-90">
                Dean, NPS Group of Institutions, NAFL and TISB
              </p>
            </div>
            
            <div className="text-sm md:text-[15px] leading-relaxed text-justify flex flex-col gap-4">
              <p>
                Education has a multifaceted function. The transformation from
                childhood to adulthood is an important one. Education has a major
                role to play in this process.
              </p>
              <p>
                In Swami Vivekananda’s words, “Education is not the amount of
                information that is put in to your brain and runs riot there,
                undigested all your life. We want that education, by which
                character is formed, strength of mind is increased, intellect is
                expanded and by which we can stand on one’s own feet.”
              </p>
              <p>
                In addition to acquisition of knowledge, education should aim at
                physical, mental and spiritual development. There should be
                opportunity for character formation and personality development.
              </p>
              <p>
                The training one gets from schools and colleges should include
                academic excellence – professional, scientific and technological –
                attainment of life skills and vocational efficiency. The training
                should also help to manifest innate potentialities making use of
                opportunities and staying alert.
              </p>
              <p>
                Progress of a country depends on its education system. In this era
                of globalization it is necessary to understand economic, social
                and political aspects of all the countries. Practicing
                brotherhood, love and compassion between different communities,
                races and nations is of utmost importance. The emphasis on
                developing patriotism and pride in one’s culture is indispensable.
              </p>
              <p>
                Daniel Webster put it rightly “Knowledge does not comprise all
                which is contained in the large term of education. The feelings
                are to be disciplined, the passions are to be restrained; true and
                worthy motives are to be inspired, a profound religious feeling is
                to be instilled and pure morality inculcated under all
                circumstances. All this is comprised in education.”
              </p>
              <p>
                Education in its true sense leads to health and fitness, happy
                relationships, meaningful work and personal fulfilment. We at NPS
                try to promote an atmosphere where education is a blend of
                progressive ideas from the best in the Indian setting and culture.
                Students are given personal care and support so that they take the
                right place in the Global society.
              </p>
            </div>
          </div>
        </div>

        {/* --- Card 3: Dr. Bindu Hari (Text Left, Image Right) --- */}
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm flex flex-col lg:flex-row gap-8 md:gap-12 items-start">
          {/* Text Content */}
          <div className="w-full lg:w-2/3 flex flex-col gap-4 text-[#0D1D85] order-2 lg:order-1">
            <div>
              <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold mb-1">
                Dr. Bindu Hari
              </h3>
              <p className="font-bold text-sm md:text-base opacity-90">
                Director, NPS Group of Institutions, NAFL and TISB
              </p>
            </div>
            
            <div className="text-sm md:text-[15px] leading-relaxed text-justify flex flex-col gap-4">
              <p>
                Every student comes to us with special goals, dreams and
                expectations of what their future might hold.
              </p>
              <p>
                We envision a school environment to help students achieve their
                potential, offer guidance, hone their leadership skills and foster
                in students the confidence to explore a new range of interests,
                ultimately contributing positively to the societies they live in.
                It is our belief that every student in our school has the ability
                to succeed not just academically but as individuals in their own
                unique ways.
              </p>
              <p>
                An enthusiastic and professional body of faculty ensures that
                excellence is promoted in all aspects of school life along with
                special emphasis on life skills and lifelong learning, in order to
                prepare students for life beyond school.
              </p>
              <p>
                We are proud of the strength of the partnership between parents,
                staff and students which underpin the degree of progress our
                students attain.
              </p>
              <p>
                Through a combination of dedication, understanding and
                appreciation, we encourage our students to aim high and achieve
                their goals, in keeping with our motto – Reach Out, Reach High and
                Reach Beyond.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="w-full lg:w-1/3 flex-shrink-0 order-1 lg:order-2">
            <img
              src="https://res.cloudinary.com/deql01hyd/image/upload/v1790515682/leadership_director.jpg"
              alt="Dr. Bindu Hari"
              className="w-full h-auto object-cover rounded-xl shadow-md aspect-[3/4] lg:aspect-auto"
            />
          </div>
        </div>

        {/* --- Card 4: Dr. Anuja Pandey (Image Left, Text Right) --- */}
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm flex flex-col lg:flex-row gap-8 md:gap-12 items-start">

          {/* Image */}
          <div className="w-full lg:w-1/3 flex-shrink-0 order-1">
            <img
              src="/assets/leadership/leadership2.PNG"
              alt="Dr. Anuja Pandey"
              className="w-full h-auto object-cover rounded-xl shadow-md aspect-[3/4] lg:aspect-auto"
            />
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-2/3 flex flex-col gap-4 text-[#0D1D85] order-2">
            <div>
              <h3 className="text-[#FDB913] text-2xl md:text-3xl font-bold mb-1">
                Dr. Anuja Pandey
              </h3>
              <p className="font-bold text-sm md:text-base opacity-90">
                Chairperson, National Public School Singanayakanahalli
              </p>
            </div>

            <div className="text-sm md:text-[15px] leading-relaxed text-justify flex flex-col gap-4">
              <p>
                At National Public School Singanayakanahalli, we believe that education is not merely the pursuit of academic excellence, but the foundation upon which character, values, and future possibilities are built.
              </p>
              <p>
                As Chairperson, I envision a learning environment where every child is encouraged to discover their potential, think independently, embrace creativity, and develop the confidence to navigate an ever-evolving world. Our responsibility extends beyond classrooms and textbooks; it lies in nurturing compassionate individuals, responsible citizens, and future leaders who combine knowledge with wisdom, ambition with integrity, and success with a sense of purpose.
              </p>
              <p>
                Rooted in a legacy of educational excellence, National Public School SinganayakanahalliCBSE – IT WORKSHOPCBSE – IT WORKSHOP is committed to providing a holistic and future-ready education that brings together strong academic foundations, scientific and technological advancement, the arts, sports, life skills, and meaningful human values. We strive to foster a culture of curiosity, critical thinking, collaboration, and lifelong learning, empowering our students to approach challenges with resilience and opportunities with confidence.
              </p>
              <p>
                I firmly believe that every child has a unique strength and that the true purpose of education is to recognise, nurture, and elevate that individuality. This belief guides our commitment to creating an inclusive, inspiring, and enriching school community where students feel valued, teachers feel empowered, and parents find a trusted partner in their children's growth.
              </p>
              <p>
                As we look to the future, our aspiration is clear: to honour the legacy that defines us while continually evolving to meet the needs of tomorrow. Together, with our dedicated educators, supportive parents, and enthusiastic learners, we seek to shape not just accomplished students, but thoughtful human beings who will make a meaningful difference to society.
              </p>
              <p>
                At , we are not simply preparing children for the future; we are empowering them to shape it.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}