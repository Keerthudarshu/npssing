"use client";
import GetId from "@/app/helpers/GetId";
import { ArrowLeft, ArrowRight } from "iconsax-react";
import React, { Children, useEffect, useRef, useState } from "react";

export const CarouselCustom = ({
  children,
  gap = 2,
  loopRequired = true,
  showDefaultButton = true,
}) => {
  const [translateValue, setTranslateValue] = useState(0);
  const movRef = useRef();
  const maxMove = useRef(0); // The maximum move value, after which sliding is not required
  const cardRef = useRef(); // Added for one of the card, to find the width of it.
  const oneMoveValue = useRef(0); // Total amount of movement per click, which is sum of card width and gap between cards
  const [finalChildrens, setFinalChildrens] = useState([]);
  const parentRef = useRef();

  const handleChildren = () => {
    // Add a ref to one of the children, to find width of the card dynamically
    setFinalChildrens(() => {
      const childrenArray = React.Children.toArray(children);
      if (childrenArray.length === 0) return [];
      const renderWithRef = () => {
        return (
          <div key="card-ref-0" ref={cardRef} className="">
            {childrenArray[0]}
          </div>
        );
      };
      return [
        renderWithRef(),
        ...childrenArray
          .slice(1, childrenArray.length)
          .map((item, index) => <div key={`card-${index + 1}`}>{item}</div>),
      ];
    });
  };

  const checkMaxMove = () => {
    if (!parentRef.current || !movRef.current) return;
    const ele = movRef.current;
    const fontSize =
      typeof window !== "undefined"
        ? parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
        : 16; // Find fontsize, so that we can decide 1rem=?px

    // Find one-move value
    if (cardRef.current) {
      oneMoveValue.current = cardRef.current.scrollWidth / fontSize + gap;
    }

    // Find visible width
    const visibleWidth = parentRef.current.offsetWidth;
    const visibleWidthInRems = visibleWidth / fontSize;

    // Find total width
    const totalWidth = ele.scrollWidth;
    const totalWidthInRem = totalWidth / fontSize;

    // Now find remaining width
    maxMove.current = Math.max(0, totalWidthInRem - visibleWidthInRems + 26);
  };

  useEffect(() => {
    handleChildren();
  }, [children]);

  useEffect(() => {
    checkMaxMove();
  }, [finalChildrens]);

  useEffect(() => {
    const handleResize = () => {
      checkMaxMove();
    };

    // Trigger checkMaxMove() on screen size changes
    window.addEventListener("resize", handleResize);

    // Cleanup: Remove event listener when component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  //-----------------------------------Related to auto scroll------------------------
  const handleAutoScroll = () => {
    if (!parentRef.current || !movRef.current) return;

    setTranslateValue((prev) =>
      prev - oneMoveValue.current >= -maxMove.current
        ? prev - oneMoveValue.current
        : loopRequired
        ? 0
        : -maxMove.current
    );
  };

  let autoScrollTimeOut = useRef(null);

  useEffect(() => {
    let timeOut = setInterval(() => {
      handleAutoScroll();
    }, 3000);

    autoScrollTimeOut.current = timeOut;
    return () => clearInterval(timeOut);
  }, []);

  //Click next
  const handleNext = () => {
    clearInterval(autoScrollTimeOut.current);
    setTranslateValue((prev) =>
      prev - oneMoveValue.current >= -maxMove.current
        ? prev - oneMoveValue.current
        : loopRequired
        ? 0
        : -maxMove.current
    );
  };

  //Click prev
  const handlePrev = () => {
    setTranslateValue((prev) =>
      prev + oneMoveValue.current <= 0
        ? prev + oneMoveValue.current
        : loopRequired
        ? -maxMove.current
        : 0
    );
  };

  return (
    <div className=" max-md:hidden w-full relative z-10 ">
      {/* Title and Arrows  */}
      <div className="w-full max-aboveIpadAir:px-8 aboveIpadAir:max-w-[70rem] aboveIpad:max-w-[78rem] flex justify-between items-center border- border-pink-700 relative mx-auto mb-16 ">
        <div className=" w-full text-themBlue text-xl font-semibold md:text-4xl pb-4 border-b- border-[#9A948D]  text-center">
          Testimonials
        </div>
      </div>
      <div
        ref={parentRef}
        className="w-full gap-[3rem] border-  border-red-900 flex flex-col justify-start items-start overflow-hidden pb-[2rem]"
      >
        <div
          style={{
            transform: `translateX(${translateValue}rem)`,
            gap: `${gap}rem`,
          }}
          className={`flex items-stretch w-max h-full border- border-blue-900 transition-all duration-500 px-[${gap}rem] max-aboveIpadAir:px-10 aboveIpadAir:px-16 `}
          ref={movRef}
        >
          {finalChildrens}
        </div>

        {/* Arrows  */}
        {showDefaultButton && (
          <div className=" flex justify-center items-center gap-5 border- w-full pl-[2rem]  relative z-10">
            <div
              className=" p-2 rounded-full bg-[#E6E9FB] cursor-pointer"
              onClick={handlePrev}
            >
              <ArrowLeft size={20} color="#0D1D85" />
            </div>
            <div
              className=" p-2 rounded-full bg-[#E6E9FB] cursor-pointer"
              onClick={handleNext}
            >
              <ArrowRight size={20} color="#0D1D85" />
            </div>
          </div>
        )}
      </div>
      {/* Arrows */}
      <div className=" flex justify-center items-center gap-5 border- w-full">
        <div
          className=" p-2 rounded-full bg-[#E6E9FB] cursor-pointer"
          onClick={handlePrev}
        >
          <ArrowLeft size={20} color="#0D1D85" />
        </div>
        <div
          className=" p-2 rounded-full bg-[#E6E9FB] cursor-pointer"
          onClick={handleNext}
        >
          <ArrowRight size={20} color="#0D1D85" />
        </div>
      </div>
    </div>
  );
};
