// app/tesla/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "tesla",
  title: "Tesla — Hassan",
  models: [
    {
      name: "Model Hassan S",
      img: "https://tesla-cdn.thron.com/delivery/public/image/tesla/3e676f6b-62e4-44ef-b020-d5d6a6ec1345/bvlatuR/std/1920x1080/Desktop-ModelS",
      desc: "Luxury performance electric sedan by Hassan"
    },
    {
      name: "Model Hassan 3",
      img: "https://tesla-cdn.thron.com/delivery/public/image/tesla/81ee5bcb-64ce-43b4-a9aa-f047bbf4c212/bvlatuR/std/1920x1080/Desktop-Model3",
      desc: "Affordable electric car designed by Hassan"
    },
    {
      name: "Model Hassan X",
      img: "https://tesla-cdn.thron.com/delivery/public/image/tesla/b9bfb87f-d3b6-45b1-a2eb-84e2af21bb23/bvlatuR/std/1920x1080/Desktop-ModelX",
      desc: "SUV with falcon wing doors by Hassan"
    }
  ]
};

const Header: React.FC = () => (
  <header className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-4 bg-transparent text-white z-50">
    <h1 className="text-2xl font-bold">Tesla Hassan</h1>
    <nav className="flex gap-6">
      <a href="#models" className="hover:underline">Models</a>
      <a href="#energy" className="hover:underline">Energy</a>
      <a href="#about" className="hover:underline">About Hassan</a>
    </nav>
  </header>
);

const Section: React.FC<{ title: string; desc: string; img: string }> = ({
  title,
  desc,
  img
}) => (
  <section
    className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white relative"
    style={{ backgroundImage: `url(${img})` }}
  >
    <div className="bg-black/40 p-10 rounded-xl text-center">
      <h2 className="text-4xl font-bold mb-4">{title}</h2>
      <p className="mb-6">{desc}</p>
      <button className="bg-white text-black px-6 py-3 rounded-full font-bold">
        Order with Hassan
      </button>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-black text-gray-400 text-center py-6 text-sm">
    © {new Date().getFullYear()} Tesla Hassan
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      {config.models.map((m, i) => (
        <Section key={i} title={m.name} desc={m.desc} img={m.img} />
      ))}
      <Footer />
    </div>
  );
}
