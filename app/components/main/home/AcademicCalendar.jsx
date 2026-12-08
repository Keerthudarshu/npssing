import { useRouter } from "next/navigation";
import React from "react";

const events = [

  {
    day: "07",
    month: "Oct",
    year: "2026",
    content: <>Special Assembly for Gandhi Jayanti and Dussehra</>,
  },


  {
    day: "09",
    month: "Oct",
    year: "2026",
    content: <>Second Parent's Teacher Meeting </>,
  },


  {
    day: "12",
    month: "Oct",
    year: "2026",
    content: <>Special Classes for Grades 11th & 12th begins</>,
  },

  {
    day: "21",
    month: "Oct",
    year: "2026",
    content: <>School reopens after Dussehra Vacations.</>,
  },




  // {
  //   day: "09",
  //   month: "Mar",
  //   year: "2026",
  //   content: <>Final Examination for Grades 1 to 8th</>,
  // },
  // {
  //   day: "09",
  //   month: "Feb",
  //   year: "2026",
  //   content: (
  //     <>
  //       09-02-26 to 21-02-26 <br />
  //       Final Examination for Grade 9th & 11th
  //     </>
  //   ),
  // },
  // {
  //   day: "19",
  //   month: "Jan",
  //   year: "2026",
  //   content: <>Final Practical Examination Grade 12</>,
  // },
  // {
  //   day: "19",
  //   month: "Jan",
  //   year: "2026",
  //   content: (
  //     <>
  //       19-01-26 to 28-01-26 <br />
  //       Second Preboard Examination For Grade 10
  //     </>
  //   ),
  // },
  // {
  //   day: "05",
  //   month: "Jan",
  //   year: "2026",
  //   content: (
  //     <>
  //       05-01-26 to 12-01-26 <br />
  //       Second Preboard Examination For Grade 12
  //     </>
  //   ),
  // },
];

const eventsPrev = [
  {
    day: "06",
    month: "Dec",
    year: "2025",
    content: (
      <>
        06-12-25 to 18-12-25 <br />
        Sahodaya Preparatory Examination for grade 12.
      </>
    ),
  },
  {
    day: "09",
    month: "Dec",
    year: "2025",
    content: (
      <>
        09-12-25 to 18-12-25 <br />
        Sahodaya Preparatory Examination.
      </>
    ),
  },
  {
    day: "15",
    month: "Dec",
    year: "2025",
    content: (
      <>
        15-12-25 to 20-12-25 <br />
        Periodic Assessment 3 For Grades 6. <br />
        Monthly Review 3 For Grades 1 to 5. <br />
        UT 2 for grade 11.
      </>
    ),
  },
  {
    day: "20",
    month: "Dec",
    year: "2025",
    content: (
      <>
        20-12-25 <br />
        Sports Day.
      </>
    ),
  },
];

export default function AcademicCalendar() {
  const router = useRouter();
  return (
    <div className="bg-[#F8F9FE] py-16 px-6 md:px-16">
      {/* --- Header --- */}
      <h2 className="text-[#0D1D85] text-3xl md:text-4xl font-bold text-center mb-15">
        Academic Calendar
      </h2>

      {/* --- Cards Grid --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {events.map((event, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
          >
            {/* Date Header */}
            <div className="flex items-center gap-4 mb-5 ml-2 mt-2">
              <div className="w-14 h-14 bg-[#FFC629] rounded-full flex items-center justify-center text-[#0D1D85] text-2xl font-bold">
                {event.day}
              </div>
              <div className="text-[#0D1D85] text-xl leading-tight font-medium">
                <div>{event.month}</div>
                <div>{event.year}</div>
              </div>
            </div>

            {/* Event Description Box */}
            <div className="bg-[#E6E9F5] rounded-xl p-5 h-48 md:h-52 text-[#0D1D85] text-[0.95rem] leading-relaxed font-medium">
              {event.content}
            </div>
          </div>
        ))}
      </div>

      {/* --- View All Button --- */}
      <div className="flex justify-center mt-12">
        <button
          onClick={() => router.push("/calendar_events")}
          className="bg-[#E6E9F5] text-[#0D1D85] px-6 py-2 rounded-xl font-medium hover:bg-[#dce0f0] transition-colors shadow-sm cursor-pointer"
        >
          View all
        </button>
      </div>
    </div>
  );
}
