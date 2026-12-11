import React from "react";
import classNames from "classnames";
import Marquee from "./magicui/marquee/marqueeDemo";
import { GiBuffaloHead } from "react-icons/gi";

const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://avatar.vercel.sh/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://avatar.vercel.sh/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/john",
  },
  {
    name: "Jane",
    username: "@jane",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jane",
  },
  {
    name: "Jenny",
    username: "@jenny",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jenny",
  },
  {
    name: "James",
    username: "@james",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/james",
  },
];

const firstRow = reviews.slice(0, Math.ceil(reviews.length / 2));
const secondRow = reviews.slice(Math.ceil(reviews.length / 2));

const ReviewCard = ({ img, name, username, body }) => {
  return (
    <figure
      className={classNames(
        "relative w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] bg-zinc-800  dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img className="rounded-full" width="32" height="32" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  );
};

export function Testamonials() {
  return (
    <div className="relative md:my-16 flex h-[500px] w-full flex-col items-center justify-center overflow-hidden bg-background md:shadow-xl">
      <div className="w-full flex flex-col items-start px-6 md:px-10 mb-4 md:mb-8">
        <div className="rounded-full bg-[#B3B4BD] flex items-center justify-center shadow-md px-2 py-1 mb-4">
          <div className="rounded-full w-2 h-2 bg-green-600 mr-2"></div>
          <p className="text-sm font-bold text-zinc-700 ">Kiwemedia </p>
        </div>
        <div className="w-full flex items-center space-x-3">
          <GiBuffaloHead size={26} />
          <h1 className="text-2xl leading-none tracking-tight text-white md:text-4xl ">
            Testamonials :-;
          </h1>
        </div>
      </div>

      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-b dark:to-slate-900/10 from-[#ffffff1a] dark:from-background"></div>
      {/* <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-b from-[#ffffff45] dark:from-background"></div> */}
    </div>
  );
}
