"use client";
import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

function RegistrationPrintPage() {
  const searchParams = useSearchParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    const rawData = searchParams.get("data");
    if (rawData) {
      try {
        setData(JSON.parse(rawData));
      } catch (e) {
        console.error("Failed to parse data");
      }
    }
  }, [searchParams]);

  if (!data)
    return (
      <div className="p-10 text-center font-serif">Something went wrong!</div>
    );

  const GetKey = (key) => {
    switch (key) {
      case "Address":
        return "Residential Address";
      case "Office":
        return "Office Address";
      case "Tel":
        return "Telephone (R)/(O)";
      case "AnnualIncome":
        return "Annual Income";
      case "Aadhar":
        return "Aadhar card number";
      default:
        return key;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-4 flex flex-col items-center no-print-bg">
      <button
        onClick={() => window.print()}
        className="mb-4 no-print bg-blue-900 text-white px-8 py-2 rounded shadow hover:bg-blue-800 cursor-pointer font-bold"
      >
        Print Form
      </button>

      {/* Optimized Container for Print */}
      <div className="print-container w-full max-w-[800px] md:w-[800px] print:w-full bg-white p-4 md:p-[25px] print:p-[25px] text-black font-serif leading-tight border border-gray-400">
        {/* --- HEADER SECTION --- */}
        <div className="relative mb-4 md:mb-6 print:mb-6 flex flex-col md:block print:block">
          {/* Photo */}
          <div className="order-4 md:order-none print:order-none relative md:absolute print:absolute md:right-0 print:right-0 md:top-0 print:top-0 w-20 flex flex-col items-center mx-auto mb-4 md:mb-0 print:mb-0">
            <div className="w-20 h-24 border border-black flex items-center justify-center text-[10px]">
              Photo
            </div>
            <p className="text-[7.5px] print:text-[7.5px] text-gray-700 text-center mt-1 leading-tight">
              Please paste the student&apos;s photograph in the space provided when submitting the printed form at the school.
            </p>
          </div>

          <div className="order-2 md:order-none print:order-none flex flex-col md:flex-row print:flex-row justify-center items-center gap-4 md:pr-20 print:pr-20">
            <img
              src="/assets/logo/logo.png"
              alt="logo"
              className="w-14 h-14 object-contain"
            />
            <div className="text-center">
              <h1 className="text-lg md:text-xl print:text-xl font-bold uppercase m-0">
                National Public School
              </h1>
              <h2 className="text-[12px] md:text-[13px] print:text-[13px] font-bold uppercase m-0">
                SINGANAYAKANAHALLI
              </h2>
            </div>
          </div>
          <div className="order-3 md:order-none print:order-none text-center mt-2 md:mt-1 print:mt-1 md:pr-20 print:pr-20">
            <p className="text-[10px] m-0">
              #95/1, RTO office road, Singanayakanahalli, Yelahanka, Bangalore
              -560064
            </p>
            <h3 className="mt-2 text-[14px] font-bold underline uppercase">
              Application for Registration only
            </h3>
            <p className="text-[10px] mt-1">CBSE Affiliation Number - 831003</p>
          </div>
        </div>

        {/* --- STUDENT INFO --- */}
        <table className="w-full border-collapse border border-black text-[11px] block md:table print:table">
          <tbody className="block md:table-row-group print:table-row-group">
            <tr className="flex flex-col md:table-row print:table-row">
              <td className="border border-black p-1.5 w-full md:w-[40%] print:w-[40%] align-top block md:table-cell print:table-cell">
                <div className="font-bold mb-1">
                  Full Name of the Pupil (in block letters)
                </div>
                <div className="uppercase font-bold underline">
                  {data?.fullName}
                </div>
              </td>
              <td className="border border-black p-1.5 w-full md:w-[40%] print:w-[40%] block md:table-cell print:table-cell">
                <div className="border-b border-gray-200 pb-1 mb-1">
                  <span className="font-bold">Date of Birth In figures</span>:{" "}
                  <span className="underline">{data?.dob}</span>
                </div>
                <div>
                  <span className="font-bold">In words</span>:{" "}
                  <span className="italic underline">{data?.dobWords}</span>
                </div>
              </td>
              <td className="border border-black p-1.5 w-full md:w-[20%] print:w-[20%] block md:table-cell print:table-cell">
                <div className="border-b border-gray-200 pb-1 mb-1">
                  <span className="font-bold">Class:</span>{" "}
                  <span className="underline">{data?.classApplying}</span>
                </div>
                <div>
                  <span className="font-bold">Year:</span>{" "}
                  <span className="underline">{data?.year}</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* --- DETAIL BAR --- */}
        {/* FIX: Added border-t border-black to ensure line between this and table above */}
        <div className="w-full border border-black text-center font-bold text-[10px] grid grid-cols-2 md:table print:table border-collapse mt-[-1px]">
          {/* Header Row */}
          <div className="contents md:table-row print:table-row bg-gray-50 md:h-7 print:h-7">
            {[
              "Place of Birth",
              "Nationality",
              "Religion",
              "Category",
              "Mother Tongue",
              "Gender",
            ].map((head, i) => (
              <div
                key={i}
                className={`
                    border-b border-black md:border-b-0 print:border-b-0 
                    border-r last:border-r-0 md:border-r md:last:border-r print:border-r print:last:border-r
                    p-1 md:p-0 print:p-0
                    md:w-1/6 print:w-1/6 md:table-cell print:table-cell align-middle
                    ${i % 2 !== 0 ? "border-r-0 md:border-r print:border-r" : ""} 
                    hidden md:table-cell print:table-cell
                  `}
              >
                {head}
              </div>
            ))}
          </div>

          {/* Data Row */}
          <div className="contents md:table-row print:table-row h-auto md:h-8 print:h-8">
            {[
              { l: "Place of Birth", v: data?.placeOfBirth },
              { l: "Nationality", v: data?.nationality },
              { l: "Religion", v: data?.religion },
              { l: "Category", v: data?.category },
              { l: "Mother Tongue", v: data?.motherTongue },
              { l: "Gender", v: data?.gender },
            ].map((item, i) => (
              <div
                key={i}
                className={`
                    border-b border-black md:border-b-0 print:border-b-0 
                    border-r md:border-r print:border-r
                    p-2 md:p-0 print:p-0
                    md:table-cell print:table-cell align-middle
                    ${i % 2 !== 0 ? "border-r-0 md:border-r print:border-r" : ""} 
                    ${i >= 4 ? "border-b-0 md:border-b-0 print:border-b-0" : ""}
                  `}
              >
                <span className="md:hidden print:hidden block text-gray-500 text-[9px]">
                  {item.l}
                </span>

                {item.l === "Gender" ? (
                  <div className="flex justify-center gap-2">
                    <span
                      className={`flex items-center gap-1 ${item.v === "M" ? "font-bold" : ""}`}
                    >
                      <input
                        type="checkbox"
                        checked={item.v === "M"}
                        readOnly
                        className="w-3 h-3"
                      />{" "}
                      M
                    </span>
                    <span
                      className={`flex items-center gap-1 ${item.v === "F" ? "font-bold" : ""}`}
                    >
                      <input
                        type="checkbox"
                        checked={item.v === "F"}
                        readOnly
                        className="w-3 h-3"
                      />{" "}
                      F
                    </span>
                  </div>
                ) : (
                  item.v
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="h-2"></div>

        {/* --- DISABILITY & SIBLING --- */}
        <table className="w-full border-collapse border border-black text-[10px] block md:table print:table">
          <tbody className="block md:table-row-group print:table-row-group">
            <tr className="flex flex-col md:table-row print:table-row">
              <td className="border border-black p-1.5 w-full md:w-1/2 print:w-1/2 block md:table-cell print:table-cell">
                <div className="mb-1">
                  <b>Does your child have any disability (Yes/No):</b>{" "}
                  {data?.disability}
                </div>
                <div>
                  <b>Any evidence of learning disability (Yes/No):</b>{" "}
                  {data?.learningDisability}
                </div>
              </td>
              <td className="border border-black p-1.5 w-full md:w-1/2 print:w-1/2 align-top block md:table-cell print:table-cell">
                <b>Sibling's name, school & class studying in:</b>{" "}
                {data?.siblingDetails || "-"}
              </td>
            </tr>
            <tr className="flex flex-col md:table-row print:table-row">
              <td className="border border-black p-1.5 block md:table-cell print:table-cell">
                <b>Student Aadhar card number:</b>{" "}
                <span className="underline">{data?.studentAadhar}</span>
              </td>
              <td className="border border-black p-1.5 block md:table-cell print:table-cell">
                <b>Second Language:</b>{" "}
                <span className="underline">{data?.secondLanguage}</span>
              </td>
            </tr>
          </tbody>
        </table>

        {/* --- PARENT DETAILS --- */}
        <div className="mt-3 mb-0.5 text-[11px] font-bold">
          Details of Parents:-
        </div>
        <div className="flex text-[10px] font-bold max-md:hidden">
          <div className="w-1/2 pl-1">Father</div>
          <div className="w-1/2 pl-1">Mother:</div>
        </div>
        <table className="w-full border-collapse border border-black text-[10px] block md:table print:table">
          <tbody className="block md:table-row-group print:table-row-group">
            {[
              "Name",
              "Address",
              "Tel",
              "Mobile",
              "Email",
              "Profession",
              "Position",
              "Office",
              "AnnualIncome",
              "Aadhar",
            ].map((key) => (
              <tr
                key={key}
                className="flex flex-col md:table-row print:table-row"
              >
                {/* FATHER'S CELL */}
                <td className="border border-black p-1 w-full md:w-1/2 print:w-1/2 block md:table-cell print:table-cell align-top">
                  <div
                    className={
                      key === "Address" || key === "Office"
                        ? "min-h-[80px]"
                        : ""
                    }
                  >
                    <span className="md:hidden print:hidden font-bold text-gray-500 mr-1">
                      Father's
                    </span>
                    <b>{GetKey(key)}:</b>
                    <div className="whitespace-pre-wrap mt-0.5">
                      {data[`father${key}`]}
                    </div>
                  </div>
                </td>

                {/* MOTHER'S CELL */}
                <td className="border border-black p-1 w-full md:w-1/2 print:w-1/2 block md:table-cell print:table-cell align-top">
                  <div
                    className={
                      key === "Address" || key === "Office"
                        ? "min-h-[80px]"
                        : ""
                    }
                  >
                    <span className="md:hidden print:hidden font-bold text-gray-500 mr-1">
                      Mother's
                    </span>
                    <b>{GetKey(key)}:</b>
                    <div className="whitespace-pre-wrap mt-0.5">
                      {data[`mother${key}`]}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* --- SCHOOLING --- */}
        <div className="mt-3 font-bold text-[11px]">
          Details of Previous Schooling:
        </div>

        <div className="w-full overflow-x-auto print:overflow-visible">
          <table className="w-full min-w-[500px] md:min-w-0 print:min-w-0 border-collapse border border-black mt-1 text-[9px] text-center">
            <thead>
              <tr className="h-7 bg-gray-50 text-[10px]">
                <th className="border border-black p-1 w-20">Year</th>
                <th className="border border-black p-1">School</th>
                <th className="border border-black p-1 w-12">Class</th>
                <th className="border border-black p-1 w-12">Board</th>
                <th className="border border-black p-1">
                  Grades and marks obtained in final Exam
                </th>
              </tr>
            </thead>
            <tbody>
              {data?.history && data.history.length > 0
                ? data.history.map((row, i) => (
                    <tr key={i} className="h-7">
                      <td className="border border-black p-1">
                        20{row.yearFrom || "__"} - 20{row.yearTo || "__"}
                      </td>
                      <td className="border border-black p-1 text-left px-2">
                        {row.school}
                      </td>
                      <td className="border border-black p-1">{row.class}</td>
                      <td className="border border-black p-1">{row.board}</td>
                      <td className="border border-black p-1">
                        <div className="flex justify-around">
                          <span>
                            <b>ENG:</b> {row.marksEng}
                          </span>
                          <span>
                            <b>Hin/Kan:</b> {row.marksHindi}
                          </span>
                          <span>
                            <b>Mat:</b> {row.marksMath}
                          </span>
                          <span>
                            <b>Sci:</b> {row.marksScience}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                : [1, 2, 3].map((_, i) => (
                    <tr key={i} className="h-7">
                      <td className="border border-black"></td>
                      <td className="border border-black"></td>
                      <td className="border border-black"></td>
                      <td className="border border-black"></td>
                      <td className="border border-black"></td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>

        {/* --- OFFICE USE SECTION --- */}
        <div className="mt-6 border border-black p-3 text-[11px] avoid-break">
          <div className="text-center font-bold uppercase mb-4 text-[12px]">
            FOR OFFICE USE ONLY
          </div>
          <div className="flex justify-between h-8 mb-4">
            <div className="w-1/2">
              <b>Remarks</b>
            </div>
            <div className="w-32 text-right mr-10">
              <b>Class</b>
            </div>
          </div>
          <div className="flex flex-col md:flex-row print:flex-row justify-between items-start md:items-end print:items-end mt-6 gap-4 md:gap-0 print:gap-0">
            <div className="space-y-2 text-[10px] w-full md:w-auto print:w-auto">
              <div>
                <b>Place :</b>
              </div>
              <div>
                <b>Date :</b>
              </div>
            </div>
            <div className="font-bold border-t border-black px-12 pt-1 w-full md:w-auto print:w-auto text-center">
              Principal
            </div>
          </div>
        </div>

        {/* --- DOCUMENTS, RULES, DECLARATION, SIGNATURES --- */}
        <div className="mt-4 text-[10px] leading-relaxed">
          <div className="font-bold mb-1">
            ★ Documents to be submitted along with the application during
            entrance examination or interaction: (attested by parents).
          </div>
          <ol className="list-decimal pl-5 space-y-0.5 mb-3">
            <li>Students Birth Certificate.</li>
            <li>Copies of Aadhar card (Student and parents).</li>
            <li>2 passport-size photographs of the student and the parents.</li>
            <li>
              Copies of Marks card of the last 3 years (only for classes 2-11).
            </li>
            <li>
              Class 1 applicant should submit study certificate from previous
              school.
            </li>
            <li>Caste Certificate (if applicable).</li>
            <li>
              Transfer Certificate to be submitted on / before commencement of
              academic session.
            </li>
          </ol>

          <div className="space-y-2 font-bold mb-4">
            <p>
              ★Registration for admission does not ensure an admission.
              Admission is granted on merit only. Entrance test for classes I to
              XI is conducted before granting admission.
            </p>
            <p>
              ★An annual fee increase of 5 to 10 percent is effective to offset
              the increasing expenditure by way of salary, maintenance and
              material expenditure. National Public School is a private
              self-financing institution.
            </p>
            <p>
              ★If Intimation is not received, it should be presumed that there
              is no vacancy during the year and no separate intimation is sent
              to the candidates not selected.
            </p>
          </div>

          <div className="mb-8 text-justify">
            <span className="font-bold mr-1">I</span>
            <span className="inline-block border-b border-black w-48 text-center px-2 uppercase font-bold">
              {data?.declarationName}
            </span>
            <span className="ml-1 font-bold">
              hereby declare that the above filled information is correct to
              best of my knowledge. <br /> I also have read the rules and
              regulations of National Public School, Singanayakanahalli and I
              fully agree to abide by them as long as my child is a student
              there.
            </span>
          </div>

          {/* Parent Signatures & Date */}
          <div className="flex flex-col md:flex-row print:flex-row justify-between items-end gap-10 md:gap-0 print:gap-0 font-bold mt-10 mb-4">
            <div className="flex items-end w-full md:w-auto print:w-auto">
              <span className="pb-1">Date</span>
              <span className="ml-2 border-b border-black w-32 inline-block">
                {data?.declarationDate}
              </span>
            </div>
            <div className="flex flex-col items-center w-full md:w-auto print:w-auto">
              {/* FIX: Used border-t to show line above signature */}
              <div className="w-48 border- border-black mb-1"></div>
              <div>Signature of Father</div>
            </div>
            <div className="flex flex-col items-center w-full md:w-auto print:w-auto">
              {/* FIX: Used border-t to show line above signature */}
              <div className="w-48 border- border-black mb-1"></div>
              <div>Signature of Mother</div>
            </div>
          </div>

          <div className="mt-6 text-left">
            <p className="text-xs md:text-sm print:text-xs font-sans font-semibold text-black">
              <span className="text-red-600">*</span> The document will be sent to your registered email address. Please print it and bring a copy to school.
            </p>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 10mm;
          }
          .no-print {
            display: none !important;
          }
          body {
            background: white !important;
            margin: 0;
            padding: 0;
            -webkit-print-color-adjust: exact;
          }
          .print-container {
            border: none !important;
            /* FIX 1: Set width to 99% to prevent right border cut-off */
            width: 99% !important;
            max-width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
            box-shadow: none !important;
          }
          .no-print-bg {
            background: white !important;
            padding: 0 !important;
          }
          .avoid-break {
            break-inside: avoid;
            page-break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
}

export default function PageContent() {
  return (
    <div>
      <Suspense fallback={"Loading..."}>
        <RegistrationPrintPage />
      </Suspense>
    </div>
  );
}
