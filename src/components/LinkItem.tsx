import React, { useState } from "react";

interface LinkItemProps {
  original: string;
  short: string;
}

const LinkItem: React.FC<LinkItemProps> = ({ original, short }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(short);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full md:w-3/4 flex flex-col md:flex-row justify-between bg-gray-100 rounded-lg p-3 gap-3 md:gap-0">
      <a href={original} className="text-very-dark-blue break-all">
        {original}
      </a>
      <div className="flex gap-3 md:gap-0 md:items-center">
        <a href={short} className="text-cyan-500">
          {short}
        </a>
        <button
          onClick={handleCopy}
          className={`ml-3 px-4 py-2 rounded text-white ${
            copied ? "bg-very-dark-violet" : "bg-cyan-500 hover:bg-cyan-600"
          }`}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
};

export default LinkItem;
