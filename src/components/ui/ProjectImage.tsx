"use client";

import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";

/** 制作実績の画像。未登録・読み込み失敗のどちらでも、雪原の意匠に切り替わります。 */
export function ProjectImage({ image }: { image: Project["image"] }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="project-image">
      {image && !failed ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 55vw, 92vw"
          onError={() => setFailed(true)}
          className="object-cover"
        />
      ) : (
        <div className="project-image__fallback">
          <span>{image ? "画像を読み込めませんでした" : "画像準備中"}</span>
        </div>
      )}
    </div>
  );
}
