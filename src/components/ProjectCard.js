"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules"; // ← added for subtle auto-slide
import "swiper/css";
import "swiper/css/autoplay";
import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <div
      className={`
        group relative rounded-2xl overflow-hidden
        bg-gradient-to-br from-slate-900/90 to-slate-950/90
        backdrop-blur-sm border border-slate-800/60
        shadow-xl shadow-black/40
        transition-all duration-500
        hover:shadow-2xl hover:shadow-emerald-900/20
        hover:-translate-y-1.5 hover:border-emerald-700/40
      `}
    >
      {/* Subtle gradient overlay on hover */}
      <div
        className={`
          absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-transparent to-blue-500/5
          opacity-0 group-hover:opacity-100 transition-opacity duration-700
          pointer-events-none
        `}
      />

      {/* Image Carousel */}
      <div className="relative h-56 md:h-64 overflow-hidden">
        {project.images?.length > 0 ? (
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={800}
            className="h-full w-full"
          >
            {project.images.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="relative h-full w-full">
                  <Image
                    src={img}
                    alt={`${project.title} screenshot ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={index === 0}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          // Nice fallback when no images
          <div className="h-full w-full bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center">
            <span className="text-8xl font-black text-slate-700/30 tracking-tighter">
              {project.title?.[0] || "?"}
            </span>
          </div>
        )}

        

        {/* Very subtle gradient border effect on hover */}
        <div
          className={`
            absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity
            border border-transparent bg-gradient-to-r from-emerald-500/30 via-cyan-500/20 to-emerald-500/30
            bg-clip-padding p-[1px] -z-10
          `}
        />
      </div>

      {/* Content area */}
      <div className="p-6 md:p-7 space-y-5">
        <h3
          className={`
            text-2xl font-semibold tracking-tight
            bg-gradient-to-r from-emerald-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent
          `}
        >
          {project.title}
        </h3>

        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack - minimal + hover animation */}
        <div className="flex flex-wrap gap-2">
          {project.tech?.map((tech, i) => (
            <span
              key={i}
              className={`
                text-xs font-medium px-3 py-1 rounded-full
                bg-slate-800/60 text-emerald-300/90
                border border-slate-700/50
                transition-all duration-300
                hover:bg-emerald-950/40 hover:text-emerald-200 hover:border-emerald-700/50
                hover:scale-105
              `}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-2" />

        {/* Links - cleaner & icon-only on mobile if wanted */}
        <div className="flex items-center gap-6 text-sm">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                flex items-center gap-2 text-slate-400 hover:text-emerald-400
                transition-colors duration-300 group/link
              `}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577 0-.285-.01-1.04-.015-2.04-3.338.723-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.308 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              <span className="group-hover/link:underline underline-offset-4">Code</span>
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                flex items-center gap-2 text-slate-400 hover:text-cyan-400
                transition-colors duration-300 group/link
              `}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span className="group-hover/link:underline underline-offset-4">Live</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}