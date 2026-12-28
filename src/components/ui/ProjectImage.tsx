"use client";

import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";

type ProjectImageProps = {
  image: Project["image"];
  /** 実際の表示幅。適切な解像度の画像を選ぶために使う */
  sizes: string;
};

/** 制作実績の画像。未登録・読み込み失敗のどちらでも、雪原の意匠に切り替わります。 */
export function ProjectImage({ image, sizes }: ProjectImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="project-image">
      {image && !failed ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          onError={() => setFailed(true)}
          className="object-cover object-top"
        />
      ) : (
        <span className="project-image__fallback">
          <span>{image ? "画像を読み込めませんでした" : "画像準備中"}</span>
        </span>
      )}
    </span>
  );
}
