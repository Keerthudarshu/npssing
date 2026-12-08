"use client";

import Intro from "../components/Intro";
import PageRender from "../components/PageRender";

export default function ClientPage({ title }) {
  return (
    <div className="bg-[#F4F5FF]">
      <Intro title={title} />
      <PageRender />
    </div>
  );
}
