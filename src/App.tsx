import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Shortener from "./components/Shortener";
import Statistics from "./components/Statistics";
import Boost from "./components/Boost";
import Footer from "./components/Footer";
import './index.css';


interface Link {
  id: string;
  original: string;
  short: string;
}

const STORAGE_KEY = "shortLinks";
const BITLY_ENDPOINT = "https://api-ssl.bitly.com/v4/shorten";
const BITLY_TOKEN = "Bearer 7a32e1dbc7d361c59ce06ceb7b4acd221421ebab";

function App() {
  const [links, setLinks] = useState<Link[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setLinks(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
  }, [links]);

  const handleShorten = async (url: string) => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch(BITLY_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: BITLY_TOKEN,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ long_url: url, domain: "bit.ly" }),
      });
      const data = await res.json();
      if (!res.ok || !data.link) throw new Error(data.message || "Error shortening URL");

      const newEntry: Link = {
        id: Date.now().toString(),
        original: url,
        short: data.link,
      };

      setLinks([newEntry, ...links]);
    } catch (e: any) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-poppins">
      <Header />
      <Hero />
      <Shortener onShorten={handleShorten} links={links} loading={loading} error={error} />
      <Statistics />
      <Boost />
      <Footer />
    </div>
  );
}

export default App;
