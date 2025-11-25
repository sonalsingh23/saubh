"use client";

import { useEffect, useState } from "react";

const AVATAR_URLS = [
  '/avatars/avatar1.svg',
  '/avatars/avatar2.svg',
  '/avatars/avatar3.svg',
  '/Saubh.jpg'
];

export default function ProfileIcon() {
  // Use a deterministic initial index so server-rendered HTML matches client HTML
  const [index, setIndex] = useState(0);
  const src = AVATAR_URLS[index] ?? '/Saubh.jpg';

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % AVATAR_URLS.length), 7000);
    return () => clearInterval(id);
  }, []);

  const handleClick = () => setIndex((i) => (i + 1) % AVATAR_URLS.length);

  return (
    <button
      onClick={handleClick}
      aria-label="Profile avatar — click to change"
      title="Click to change avatar"
      className="relative p-0.5 rounded-full hover:scale-105 transition-transform duration-200"
      type="button"
    >
      <span aria-hidden className="absolute -inset-0.5 rounded-full bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 opacity-90 blur-sm" />
      <img
        src={src}
        alt="profile"
        className="relative inline-block w-12 h-12 rounded-full shadow-md object-cover bg-white"
        onError={(e: any) => { e.currentTarget.src = '/Saubh.jpg'; }}
      />
    </button>
  );
}
