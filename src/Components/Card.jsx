import React from "react";

function Card({ src, name, description }) {
  return (
    <div className="w-[300px] overflow-hidden rounded-[20px] flex flex-col gap-[5px] shadow-[0px_4px_10px_0px]">
      <img src={src} />
      <h1 className="text-2xl font-bold px-[10px]">{name}</h1>
      <p className="px-[10px]">{description}</p>
    </div>
  )
}

export default Card;