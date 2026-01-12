import React from "react";

type CardProps = {
  imgSrc?: string;
  imgAlt?: string;
  widthRem?: number;
  children: React.ReactNode;
};

export function Card({ imgSrc, imgAlt = "...", widthRem = 18, children }: CardProps) {
  return (
    <div className="card" style={{ width: `${widthRem}rem` }}>
      {imgSrc ? <img src={imgSrc} className="card-img-top" alt={imgAlt} /> : null}
      <div className="card-body">{children}</div>
    </div>
  );
}
