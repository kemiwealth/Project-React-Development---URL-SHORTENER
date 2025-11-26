import React, { useState } from "react";
import LinkItem from "./LinkItem";

interface Link {
  id: string;
  original: string;
  short: string;
}

interface ShortenerProps {
  onShorten: (url: string) => Promise<void>;
  links: Link[];
  loading: boolean;
  error: string;
}

const Shortener: React.FC<ShortenerProps> = ({ onShorten, links, loading, error }) => {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    onShorten(url);
    setUrl("");
  };

  return (
    <div className="shortener-section bg-[url('/bg-boost-desktop.svg')] bg-no-repeat bg-center rounded-lg p-6 md:p-10 flex gap-4 md:flex-row">
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 w-full max-w-2xl">
        <input
          type="text"
          placeholder="Shorten a link here..."
          className="bg-white flex-1 p-3 rounded-md outline-none"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          type="submit"
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold px-6 py-3 rounded-md"
        >
          {loading ? "Loading..." : "Shorten It!"}
        </button>
      </form>
      {error && <p className="text-red-500 mt-2">{error}</p>}

      <div className="flex flex-col gap-3 mt-6 w-full">
        {links.map((link) => (
          <LinkItem key={link.id} original={link.original} short={link.short} />
        ))}
      </div>
    </div>
  );
};

export default Shortener;
