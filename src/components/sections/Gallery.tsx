"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { asset } from "@/lib/site";
import type { Project } from "@/types";
export function Gallery({
  slug,
  name,
  screens,
}: Pick<Project, "slug" | "name"> & Required<Pick<Project, "screens">>) {
  const [index, select] = useState(0);
  const reduced = useReducedMotion();
  const [id, , caption] = screens[index];
  return (
    <figure className="gallery">
      <div role="group" aria-label={name + " screenshots"}>
        {screens.map(([key, title], i) => (
          <button
            key={key}
            onClick={() => select(i)}
            aria-pressed={index === i}
          >
            {title}
          </button>
        ))}
      </div>
      <motion.div
        className="slide"
        key={id}
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Image
          unoptimized
          fill
          alt={caption}
          src={asset("/projects/" + slug + "-" + id + ".webp")}
        />
      </motion.div>
      <figcaption aria-live="polite">{caption}</figcaption>
    </figure>
  );
}
