"use client";

import {
  portfolioCategories,
  PortfolioCategory,
  portfolioDatabase,
  Portfolio,
} from "@/database/portfolio.database";
import Image from "next/image";
import { useState } from "react";
import { PortfolioModal } from "../portfolioModal";

export const PortfolioPage = () => {
  const [active, setActive] = useState<PortfolioCategory>("all");
  const [selectedProject, setSelectedProject] = useState<Portfolio | null>(
    null,
  );

  const visible = portfolioDatabase
    .filter(
      (portfolio) =>
        active === "all" || portfolio.categories.includes(active),
    )
    .sort((a, b) => b.id - a.id);

  const portfolioModal = (id: number) => {
    const project = portfolioDatabase.find((portfolio) => portfolio.id === id);
    setSelectedProject(project ?? null);
  };

  return (
    <main className="w-full bg-brand3 flex flex-col justify-center items-center px-gutter xl:px-0 pt-[40px]">
      <section className="w-full max-w-7xl flex flex-col items-center gap-10 px-gutter xl:px-0 pt-5">
        <h2 id={"portfolio"} className="text-4xl font-bold text-grey1">
          Portfólio
        </h2>
        <p className="text-center">
          Estes são projetos Full Stack, Back-End e Front-End que já desenvolvi.
          clique no projeto para mais detalhes sobre cada um.
        </p>
        <div className="w-full flex flex-col gap-2 justify-center items-center">
          <div
            role="group"
            aria-label="Filtrar projetos"
            className="w-full grid grid-cols-1 sm:grid-cols-5 gap-2 mb-3"
          >
            {portfolioCategories.map((categorie) => (
              <button
                key={categorie.id}
                type="button"
                aria-pressed={active === categorie.id}
                onClick={() => setActive(categorie.id)}
                className={`w-full min-w-0 whitespace-nowrap rounded-full px-1 py-2 text-xs sm:px-4 sm:text-sm transition-colors duration-200 ${
                  active === categorie.id
                    ? "bg-brand1 text-whiteFixed"
                    : "border border-grey5 text-grey1 hover:bg-brand1/30"
                }`}
              >
                {categorie.label}
              </button>
            ))}
          </div>
          {visible.length === 0 ? (
            <p className="w-full text-center text-lg text-grey2 py-10">
              Nenhum projeto para a categoria escolhida.
            </p>
          ) : (
            <ul
              key={active}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visible.map((portfolio, i) => (
                <li
                  key={portfolio.id}
                  style={{ animationDelay: `${i * 60}ms` }}
                  className="animate-card-in group cursor-pointer motion-reduce:animate-none"
                  onClick={() => portfolioModal(portfolio.id)}
                >
                  <figure className="relative m-0 h-60 w-full overflow-hidden rounded-2xl bg-neutral-900">
                    <Image
                      src={portfolio.image}
                      alt={portfolio.alt}
                      aria-label={portfolio.aria}
                      width={100}
                      height={100}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 transition-colors duration-300 group-hover:bg-black/75" />
                    <div className="pointer-events-none absolute inset-5 rounded-xl border border-white/75 opacity-0 scale-95 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100" />
                    <figcaption className="pointer-events-none absolute inset-x-0 bottom-6 z-10 px-8 text-center text-2xl font-light text-white transition-all duration-300 group-hover:bottom-1/2 group-hover:translate-y-1/2">
                      {portfolio.title[0]}
                      <strong className="font-bold">
                        {portfolio.title[1]}
                      </strong>
                      {portfolio.tech_images ? (
                        <figure className="flex justify-center items-center gap-2">
                          {portfolio.tech_images.map((tech) => (
                            <Image
                              key={tech}
                              src={tech}
                              alt=""
                              width={20}
                              height={20}
                            />
                          ))}
                        </figure>
                      ) : (
                        <></>
                      )}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <PortfolioModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
};
