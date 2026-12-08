"use client";
import React from "react";
import FullCalendar from "./FullAcademic";
import FooterForHome from "../main/home/FooterForHome";

export default function RenderCalendar() {
  return (
    <div>
      <FullCalendar />
      <FooterForHome />
    </div>
  );
}
