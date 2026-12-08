"use client";

import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "What is the admission process?",
      answer: (
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-[#0D1D85]">
              Online Admission Process:
            </h4>

            <ol className="list-decimal pl-5 space-y-1 mt-1">
              <li>
                Registration has to be completed by providing a mobile number
                and email id.
              </li>

              <li>
                Once Registration is done you need to fill in the application
                form with required details.
              </li>

              <li>
                After the application form is submitted you will be informed
                about the entrance schedule.
              </li>

              <li>
                You will be contacted by the team for further assistance and
                guidance.
              </li>
            </ol>
          </div>

          <div>
            <h4 className="font-medium text-[#0D1D85]">
              Offline Admission Process:
            </h4>

            <ol className="list-decimal pl-5 space-y-1 mt-1">
              <li>
                Contact school admission team and purchase the application
                form.
              </li>

              <li>
                The team will assist in further proceedings.
              </li>
            </ol>
          </div>

          <p className="text-sm italic text-gray-500 mt-2">
            <span className="font-semibold">Please note*:</span>{" "}
            In case of online submission of application form, documents need
            to be submitted to the school office along with the print out of
            the application form.
          </p>
        </div>
      ),
    },

    {
      question: "What are the timings of the school?",
      answer: (
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <span className="font-medium">
              Montessori, Class I - Class V:
            </span>{" "}
            8:10 AM to 3:20 PM (Monday to Friday).
          </li>

          <li>
            <span className="font-medium">
              Class VI - Class X:
            </span>{" "}
            8:10 AM to 3:20 PM (Monday to Saturday).
          </li>
        </ul>
      ),
    },

    {
      question: "How many students are there in a class?",
      answer: (
        <ul className="list-none space-y-1">
          <li>
            <span className="font-medium">
              Pre-primary:
            </span>{" "}
            28-30 students (with two teachers)
          </li>

          <li>
            <span className="font-medium">
              Primary:
            </span>{" "}
            30-32 students
          </li>

          <li>
            <span className="font-medium">
              Secondary:
            </span>{" "}
            32-35 students
          </li>
        </ul>
      ),
    },
    {
      question:
        "What is the time-line for the parent to receive admission confirmation from the school?",
      answer: (
        <p>
          If your ward is selected, the parent will be contacted by the
          Admissions Team with the admission confirmation mail within a
          fortnight on completion of the entrance test and academic
          interaction.
        </p>
      ),
      
    },

   

    {
      question: "Does the school provide transport?",
      answer: (
        <p>
          Yes, school transport has been outsourced to ‘SAM TOURS & TRAVELS’.
        </p>
      ),
    },

    {
      question: "What are the safety precautions followed at the school?",
      answer: (
        <p>
          The school is monitored through 24-hour CCTV surveillance,
          compounded building, security guard and a security-controlled
          entry and exit.
        </p>
      ),
    },

    
    {
      question: "What is the second language policy of the school?",
      answer: (
        <p>
          Language options offered by school. Students need to choose a
          second language from Grade 1. The school offers Hindi/Kannada as
          a second language for students between Grades 1 to 10. All
          students are expected to study a third language from Grade 3 to 8.
          NPS, Singanayakanahalli offers Hindi/Kannada as a third language.
        </p>
      ),
    },
  ];

  return (
    <section
      id="faq"
      className="w-full bg-white py-16 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto">

        {/* FAQ TITLE */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#0D1D85] text-center mb-12">
          FAQs
        </h2>

        {/* FAQ LIST */}
        <div className="max-w-5xl mx-auto border-t border-gray-200">

          {faqData.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className="border-b border-gray-200"
              >

                {/* QUESTION */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left py-5 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex justify-between items-center gap-4">

                    <h3 className="text-base md:text-lg font-semibold text-[#0D1D85]">
                      {faq.question}
                    </h3>

                    <span
                      className={`shrink-0 text-[#0D1D85] transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      <FaPlus size={18} />
                    </span>

                  </div>
                </button>

                {/* ANSWER */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "max-h-[1000px] opacity-100 pb-6"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="text-gray-600 leading-relaxed text-sm md:text-base pr-8">
                    {faq.answer}
                  </div>
                </div>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default FAQ;