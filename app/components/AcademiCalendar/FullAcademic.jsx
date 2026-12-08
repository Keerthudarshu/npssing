import React, { useState, useMemo } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

// Full data
const calendarData = [
  // --------------------------------------------------
  // PAST EVENTS (older than the last 4 months) - commented out
  // --------------------------------------------------
  /*
  {
    id: 1,
    day: "04",
    month: "Jul",
    year: "2025",
    details: "School Election Result Declaration",
  },
  {
    id: 2,
    day: "03",
    month: "Jul",
    year: "2025",
    details: "School Election",
  },
  {
    id: 3,
    day: "27",
    month: "Jun",
    year: "2025",
    details:
      "School Election Canvassing by Contesting Students\nFrom 27-06-25 to 30-06-25",
  },
  {
    id: 4,
    day: "11",
    month: "Jun",
    year: "2025",
    details: "Filing of Nomination Papers For Upcoming School Elections",
  },
  {
    id: 5,
    day: "08",
    month: "Jun",
    year: "2025",
    details: "Parent Orientation 2025",
  },
  {
    id: 6,
    day: "05",
    month: "Jun",
    year: "2025",
    details: "Environment Day - Celebration,\nWhite Day - Celebration",
  },
  {
    id: 7,
    day: "02",
    month: "Jun",
    year: "2025",
    details:
      "Back to school Programme for Montessori- 1, 2 ,3 &\nGrades 1 to 9 & 11.",
  },
  {
    id: 8,
    day: "01",
    month: "Apr",
    year: "2025",
    details: "Summer Vacation Begins For Grade 1 to 8 and Montessori",
  },
  {
    id: 9,
    day: "29",
    month: "Mar",
    year: "2025",
    details: "Result For Grade 1 to 5 Parent Teacher Meeting -\nMontessori",
  },
  {
    id: 10,
    day: "28",
    month: "Mar",
    year: "2025",
    details: "Result For Grade 6,7,8 Parent Teacher Meeting",
  },
  {
    id: 11,
    day: "10",
    month: "Mar",
    year: "2025",
    details: "Final Examination For Grade 1 to 8 begin",
  },
  {
    id: 12,
    day: "03",
    month: "Mar",
    year: "2025",
    details: "New Session For Grade 10 & 12",
  },
  {
    id: 13,
    day: "20",
    month: "Feb",
    year: "2025",
    details: "Preboard Examination Grade 11",
  },
  {
    id: 14,
    day: "10",
    month: "Feb",
    year: "2025",
    details: "Final Examination Grade 9 & 11",
  },
  {
    id: 15,
    day: "27",
    month: "Jan",
    year: "2025",
    details: "Monthly Review-5, Periodic Assessment-3A Grade 1 to 8",
  },
  {
    id: 16,
    day: "24",
    month: "Jan",
    year: "2025",
    details: "Practical Examination For Grade 12",
  },
  {
    id: 17,
    day: "24",
    month: "Jan",
    year: "2025",
    details: "Republic Day Celebration",
  },
  {
    id: 18,
    day: "16",
    month: "Jan",
    year: "2025",
    details: "Preboard Examination 10 & 12",
  },
  {
    id: 19,
    day: "13",
    month: "Jan",
    year: "2025",
    details: "Makar Sankranthi Celebration",
  },
  // {
  //   id: 20,
  //   day: "10",
  //   month: "Jan",
  //   year: "2025",
  //   details: "Graduation Day",
  // },
  {
    id: 21,
    day: "09",
    month: "Mar",
    year: "2026",
    details: "Final Examination for Grades 1 to 8th",
  },
  {
    id: 22,
    day: "09",
    month: "Feb",
    year: "2026",
    details:
      "Final Examination for Grade 9th & 11th\nFrom 9-2-26 to 21-2-26",
  },
  {
    id: 23,
    day: "19",
    month: "Jan",
    year: "2026",
    details: "Final Practical Examination Grade 12",
  },
  {
    id: 24,
    day: "19",
    month: "Jan",
    year: "2026",
    details:
      "Second Preboard Examination For Grade 10\nFrom 19-1-26 to 28-1-26",
  },
  {
    id: 25,
    day: "05",
    month: "Jan",
    year: "2026",
    details:
      "Second Preboard Examination For Grade 12\nFrom 5-1-26 to 12-1-26",
  },
  {
    id: 26,
    day: "20",
    month: "Dec",
    year: "2025",
    details: "20-12-25\n Sports Day.",
  },
  {
    id: 27,
    day: "15",
    month: "Dec",
    year: "2025",
    details:
      "Periodic Assessment 3 For Grades 6\nMonthly Review 3 For Grades 1 to 5\nUT 2 for grade 11\nFrom 15-12-25 to 20-12-25",
  },
  {
    id: 28,
    day: "09",
    month: "Dec",
    year: "2025",
    details:
      "09-12-25 to 18-12-25\nSahodaya Preparatory Examination.",
  },
  {
    id: 29,
    day: "06",
    month: "Dec",
    year: "2025",
    details:
      "06-12-25 to 18-12-25\nSahodaya Preparatory Examination for grade 12.",
  },
  {
    id: 30,
    day: "01",
    month: "Dec",
    year: "2025",
    details:
      "Sahodaya & Preboard Examination 1 For Grades 10 & 12\nFrom 1-12-25 to 20-12-2025",
  },
  {
    id: 31,
    day: "24",
    month: "Nov",
    year: "2025",
    details:
      "24-11-25 to 28-11-25-1\nVT2/MR-3/PA-3 for grades 1 to 9 & 11.",
  },
  {
    id: 32,
    day: "08",
    month: "Nov",
    year: "2025",
    details: "8-11-25 to 17-11-25\nFirst Preparatory Examination",
  },
  {
    id: 33,
    day: "20",
    month: "Aug",
    year: "2025",
    details:
      "Periodic Assessment 2 For All Grades 6 to 10\nMonthly Review 2 Grades 1 to 5\nGrades 11 - 12 Mid Term Examination",
  },
  {
    id: 34,
    day: "24",
    month: "Jul",
    year: "2025",
    details:
      "Field Trips For Grades 1 to 12 & Montessori\nOn 24-7-25 & 25-7-25",
  },
  {
    id: 35,
    day: "07",
    month: "Jul",
    year: "2025",
    details:
      "MR1 | PA1 | VT1 | For Grades 1 to 9 & 11,\nPA1A - Grade - 10,\nUT2 - Grade -12,\nFrom 7-7-25 to 11-7-25",
  },
  */

  // ==================================================
  // UPCOMING EVENTS
  // ==================================================

  {
    id: 101,
    day: "07",
    month: "Oct",
    year: "2026",
    details: "Special Assembly for Gandhi Jayanti and Dussehra",
  },
  {
    id: 102,
    day: "09",
    month: "Oct",
    year: "2026",
    details: "Second Parent's Teacher Meeting",
  },
  {
    id: 103,
    day: "12",
    month: "Oct",
    year: "2026",
    details: "Special Classes for Grades 11th & 12th begins",
  },
  {
    id: 104,
    day: "21",
    month: "Oct",
    year: "2026",
    details: "School reopens after Dussehra Vacations.",
  },
  {
    id: 21,
    day: "09",
    month: "Mar",
    year: "2026",
    details: "Final Examination for Grades 1 to 8th",
  },
  {
    id: 25,
    day: "05",
    month: "Jan",
    year: "2026",
    details:
      "Second Preboard Examination For Grade 12\nFrom 5-1-26 to 12-1-26",
  },
  {
    id: 22,
    day: "09",
    month: "Feb",
    year: "2026",
    details:
      "Final Examination for Grade 9th & 11th\nFrom 9-2-26 to 21-2-26",
  },
  {
    id: 23,
    day: "19",
    month: "Jan",
    year: "2026",
    details: "Final Practical Examination Grade 12",
  },
  {
    id: 24,
    day: "19",
    month: "Jan",
    year: "2026",
    details:
      "Second Preboard Examination For Grade 10\nFrom 19-1-26 to 28-1-26",
  },
   {
    id: 26,
    day: "20",
    month: "Dec",
    year: "2025",
    details: "20-12-25\n Sports Day.",
  },
  {
    id: 27,
    day: "15",
    month: "Dec",
    year: "2025",
    details:
      "Periodic Assessment 3 For Grades 6\nMonthly Review 3 For Grades 1 to 5\nUT 2 for grade 11\nFrom 15-12-25 to 20-12-25",
  },
   {
    id: 30,
    day: "01",
    month: "Dec",
    year: "2025",
    details:
      "Sahodaya & Preboard Examination 1 For Grades 10 & 12\nFrom 1-12-25 to 20-12-2025",
  }
];

export default function FullCalendar() {
  const [showAll, setShowAll] = useState(false);

  // --- SORTING LOGIC ---
  const sortedCalendarData = useMemo(() => {
    // True chronological order, like a real calendar, but newest first:
    // latest year -> latest month -> latest day first.

    const monthOrder = {
      Jan: 0,
      Feb: 1,
      Mar: 2,
      Apr: 3,
      May: 4,
      Jun: 5,
      Jul: 6,
      Aug: 7,
      Sep: 8,
      Oct: 9,
      Nov: 10,
      Dec: 11,
    };

    return calendarData
      .map((item, index) => ({
        ...item,
        originalIndex: index,
        sortDate: new Date(
          parseInt(item.year, 10),
          monthOrder[item.month],
          parseInt(item.day, 10)
        ),
      }))
      .sort((a, b) => {
        const dateDiff = b.sortDate - a.sortDate;
        if (dateDiff !== 0) {
          return dateDiff;
        }

        // Same exact date: keep the original order from your data
        return a.originalIndex - b.originalIndex;
      });
  }, []);

  // Show only first 4 initially, or all if toggled
  const visibleItems = showAll
    ? sortedCalendarData
    : sortedCalendarData.slice(0, 4);

  return (
    <div className=" bg-themeBg">
      {/* --- Header --- */}
      <div className=" bg-themeOrangeColor relative py-6">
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

        <h2 className="text-[#0D1D85] text-3xl md:text-4xl underline underline-offset-2 z-4 relative font-bold text-center">
          Academic Calendar
        </h2>
      </div>

      <div className="bg-themeBg py-16 px-4 md:px-10 font-sans">
        <div className="max-w-[1400px] mx-auto">
          {/* --- Grid System --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow duration-300"
              >
                {/* Date Header */}
                <div className="flex items-center gap-3 mb-4 pl-1 pt-1">
                  {/* Yellow Circle Day */}
                  <div className="w-14 h-14 bg-[#FFC629] rounded-full flex items-center justify-center text-[#0D1D85] text-2xl font-bold flex-shrink-0">
                    {item.day}
                  </div>

                  {/* Month Year Text */}
                  <div className="text-[#0D1D85] text-lg font-medium leading-tight">
                    <div className="font-semibold">{item.month}</div>
                    <div>{item.year}</div>
                  </div>
                </div>

                {/* Event Details Box */}
                <div className="bg-[#E6E9F5] rounded-xl p-5 flex-grow text-[#0D1D85] text-[0.95rem] font-medium leading-relaxed whitespace-pre-line">
                  {item.details}
                </div>
              </div>
            ))}
          </div>

          {/* --- Toggle Button --- */}
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="flex items-center gap-2 bg-[#E6E9F5] text-[#0D1D85] px-8 py-3 rounded-xl font-bold hover:bg-[#dce0f0] transition-colors shadow-sm cursor-pointer"
            >
              {showAll ? "View Less" : "View all"}

              {showAll ? (
                <FaChevronUp size={12} />
              ) : (
                <FaChevronDown size={12} />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}