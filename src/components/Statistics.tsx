import React from "react";

const stats = [
  {
    title: "Brand Recognition",
    text: "Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instil confidence in your content.",
    icon: "/icon-brand-recognition.svg",
    offset: "mt-0",
  },
  {
    title: "Detailed Records",
    text: "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.",
    icon: "/icon-detailed-records.svg",
    offset: "mt-8",
  },
  {
    title: "Fully Customizable",
    text: "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.",
    icon: "/icon-fully-customizable.svg",
    offset: "mt-16",
  },
];

const Statistics: React.FC = () => {
  return (
    <section className="bg-gray-100 p-6 md:p-16 text-center">
      <h2 className="text-3xl font-bold text-very-dark-blue">Advanced Statistics</h2>
      <p className="text-gray-500 mt-2">
        Track how your links are performing across the web with our advanced statistics dashboard.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-8 mt-16">
        {stats.map((stat, idx) => (
          <div key={idx} className={`relative bg-white p-10 rounded-md border border-gray-300 flex-1 ${stat.offset}`}>
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-dark-violet w-16 h-16 rounded-full flex items-center justify-center">
              <img src={stat.icon} alt={stat.title} className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-very-dark-violet mt-8">{stat.title}</h3>
            <p className="text-gray-500 mt-2">{stat.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Statistics;
