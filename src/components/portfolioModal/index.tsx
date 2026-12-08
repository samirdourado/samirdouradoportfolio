"use client";

import { PointerEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  FaChevronLeft,
  FaChevronRight,
  FaExternalLinkAlt,
  FaGithub,
  FaPlay,
  FaTimes,
} from "react-icons/fa";
import { Portfolio } from "@/database/portfolio.database";

interface PortfolioModalProps {
  project: Portfolio | null;
  onClose: () => void;
}

type MediaItem =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; poster: string; videoId: string; alt: string };

const getYoutubeId = (url: string): string | null => {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
  );
  return match ? match[1] : null;
};

const buildMedia = (project: Portfolio): MediaItem[] => {
  const items: MediaItem[] = [];
  const videoId = getYoutubeId(project.video_url);

  if (videoId) {
    items.push({
      type: "video",
      poster: project.image,
      videoId,
      alt: `Vídeo do projeto ${project.name}`,
    });
  }

  project.gallery.filter(Boolean).forEach((src, i) =>
    items.push({
      type: "image",
      src,
      alt: `${project.name} - imagem ${i + 1}`,
    }),
  );

  if (items.length === 0) {
    items.push({ type: "image", src: project.image, alt: project.alt });
  }

  return items;
};

const getTechName = (path: string) =>
  path.split("/").pop()?.replace(".svg", "") ?? path;

const ProjectGallery = ({ items }: { items: MediaItem[] }) => {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const startX = useRef<number | null>(null);

  const total = items.length;
  const current = items[index];

  const goToSlide = (next: number) => {
    setPlaying(false);
    setIndex((next + total) % total);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) goToSlide(index + (dx < 0 ? 1 : -1));
  };

  const cancelDrag = () => {
    startX.current = null;
  };

  return (
    <div className="order-1 mb-7 w-full md:order-none md:mb-0">
      <div
        className="group relative aspect-video w-full touch-pan-y select-none overflow-hidden rounded-xl bg-neutral-900"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={cancelDrag}
      >
        {current.type === "video" && playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube.com/embed/${current.videoId}?autoplay=1`}
            title={current.alt}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <Image
              src={current.type === "video" ? current.poster : current.src}
              alt={current.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              draggable={false}
              className="object-contain"
            />
            {current.type === "video" && (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Reproduzir vídeo"
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-whiteFixed/90 pl-1 text-xl text-grey1 shadow-lg transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100"
              >
                <FaPlay />
              </button>
            )}
          </>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goToSlide(index - 1)}
              aria-label="Mídia anterior"
              className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-whiteFixed/80 text-grey1 transition hover:bg-whiteFixed"
            >
              <FaChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(index + 1)}
              aria-label="Próxima mídia"
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-whiteFixed/80 text-grey1 transition hover:bg-whiteFixed"
            >
              <FaChevronRight />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goToSlide(i)}
              aria-label={`Ver ${item.alt}`}
              aria-current={i === index}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                i === index
                  ? "border-brand1"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={item.type === "video" ? item.poster : item.src}
                alt=""
                fill
                sizes="80px"
                draggable={false}
                className="object-cover"
              />
              {item.type === "video" && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-xs text-whiteFixed">
                  <FaPlay />
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ModalContent = ({
  project,
  onClose,
}: {
  project: Portfolio;
  onClose: () => void;
}) => {
  const media = buildMedia(project);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 md:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-card-in relative max-h-[90vh] w-full max-w-7xl overflow-y-auto rounded-2xl bg-whiteFixed p-5 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-grey9 text-grey1 transition hover:bg-brand1/30"
        >
          <FaTimes />
        </button>

        <h2
          id="portfolio-modal-title"
          className="pr-12 text-center text-3xl font-bold text-grey1 md:text-4xl"
        >
          {project.name}
        </h2>

        <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-start md:gap-x-16">
          <div className="contents md:flex md:w-1/2 md:flex-col md:gap-5">
            <ProjectGallery items={media} />

            <div className="order-3 flex flex-col gap-5 md:order-none">
              <div>
                <h4 className="mb-3 text-sm font-semibold uppercase text-grey3">
                  Tecnologias
                </h4>
                <ul className="flex flex-wrap gap-4">
                  {project.tech_images.map((tech) => (
                    <li key={tech}>
                      <Image
                        src={tech}
                        alt={getTechName(tech)}
                        title={getTechName(tech)}
                        width={44}
                        height={44}
                        className="h-11 w-11"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-brand1 px-6 py-3 font-semibold text-whiteFixed transition-colors hover:bg-brand2"
                >
                  Acessar site <FaExternalLinkAlt className="text-sm" />
                </a>
                {project.repositories.map((repo, i) => (
                  <a
                    key={repo}
                    href={repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-grey5 px-6 py-3 font-semibold text-grey1 transition-colors hover:bg-brand1/30"
                  >
                    <FaGithub />
                    {project.repositories.length > 1
                      ? `Repositório ${i + 1}`
                      : "Repositório"}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="order-2 flex w-full flex-col gap-5 md:order-none md:w-1/2">
            <div>
              <h3 className="text-2xl font-light text-grey1">
                {project.title[0]}
                <strong className="font-bold">{project.title[1]}</strong>
              </h3>
              <div className="mt-3 flex flex-col gap-3 leading-relaxed text-grey2">
                {project.description.map((block, i) =>
                  block.type === "paragraph" ? (
                    <p key={i}>{block.text}</p>
                  ) : (
                    <ul key={i} className="list-disc space-y-1 pl-5">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PortfolioModal = ({ project, onClose }: PortfolioModalProps) => {
  if (!project) return null;
  return <ModalContent key={project.id} project={project} onClose={onClose} />;
};
