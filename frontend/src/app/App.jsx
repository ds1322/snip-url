import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://snip-url-i6c1.onrender.com";

function App() {
  const [urls, setUrls] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [currentUrl, setCurrentUrl] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  async function fetchUrls() {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/url`);
      const fetchedUrls = response.data.data.urls;
      setUrls(fetchedUrls);
      return fetchedUrls;
    } catch (error) {
      console.error("Error fetching URLs:", error);
      return [];
    }
  }

  async function createShortUrl() {
    if (!inputValue.trim()) return;
    try {
      await axios.post(`${API_BASE_URL}/api/url`, {
        url: inputValue,
      });

      const updatedUrls = await fetchUrls();
      setCurrentUrl(updatedUrls[0]);
      setInputValue("");
    } catch (error) {
      console.error("Error creating short URL:", error);
    }
  }

  async function deleteUrl(id) {
    try {
      await axios.delete(`${API_BASE_URL}/api/url/${id}`);
      if (currentUrl?._id === id) {
        setCurrentUrl(null);
      }
      await fetchUrls();
    } catch (error) {
      console.error("Error deleting URL:", error);
    }
  }

  function handleCopy(shortCode, id) {
    navigator.clipboard.writeText(`${API_BASE_URL}/${shortCode}`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  useEffect(() => {
    fetchUrls();

    window.addEventListener("focus", fetchUrls);
    return () => window.removeEventListener("focus", fetchUrls);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-neutral-50 to-neutral-100 px-6 pt-14 pb-20 flex flex-col items-center">
      {/* Hero Header */}
      <div className="w-full max-w-4xl text-center mb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-full mb-3">
          ⚡ Instant Link Shortener & Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900">
          Shorten your{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            long links
          </span>
        </h1>
        <p className="text-sm sm:text-base text-neutral-500 mt-2.5 max-w-xl mx-auto">
          Paste any messy URL below to create a clean, shareable short link with live click tracking.
        </p>
      </div>

      {/* Sleek Input Bar Card */}
      <div className="w-full max-w-4xl bg-white p-2 rounded-2xl border border-neutral-200/90 shadow-sm flex items-center gap-2 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-500/10 transition">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && createShortUrl()}
          placeholder="https://example.com/your-very-long-url-here..."
          className="flex-1 bg-transparent px-4 py-2.5 text-sm text-neutral-800 placeholder:text-neutral-400 outline-none"
        />
        <button
          onClick={createShortUrl}
          className="bg-neutral-900 text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-neutral-800 active:scale-95 transition cursor-pointer shrink-0 shadow-xs"
        >
          Shorten URL
        </button>
      </div>

      {/* Current URL Highlight Box */}
      {currentUrl && (
        <div className="w-full max-w-4xl mt-4 bg-emerald-50/90 border border-emerald-200 rounded-xl px-4 py-3 flex items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-md">
              Ready
            </span>
            <a
              href={`${API_BASE_URL}/${currentUrl.shortCode}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setTimeout(fetchUrls, 800)}
              className="font-mono text-sm font-semibold text-emerald-700 hover:underline shrink-0"
            >
              {API_BASE_URL}/{currentUrl.shortCode}
            </a>
            <p className="truncate min-w-0 flex-1 text-sm text-emerald-800/80">
              {currentUrl.originalUrl}
            </p>
          </div>
          <button
            onClick={() => handleCopy(currentUrl.shortCode, "current")}
            className="shrink-0 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 bg-white border border-emerald-200 rounded-lg hover:bg-emerald-100 active:scale-95 transition cursor-pointer"
          >
            {copiedId === "current" ? "COPIED!" : "COPY"}
          </button>
        </div>
      )}

      {/* List Section Header */}
      {urls.length > 0 && (
        <div className="w-full max-w-4xl mt-8 mb-2.5 flex items-center justify-between px-1">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Recent Links ({urls.length})
          </h2>
        </div>
      )}

      {/* URLs List */}
      <div className="w-full max-w-4xl flex flex-col gap-2.5">
        {urls.map((url) => {
          return (
            <div
              key={url._id}
              className="w-full bg-white border border-neutral-200/90 rounded-xl px-4 py-3.5 shadow-2xs flex items-center gap-4 hover:border-neutral-300 hover:shadow-sm transition"
            >
              <a
                href={`${API_BASE_URL}/${url.shortCode}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setTimeout(fetchUrls, 800)}
                className="shrink-0 font-mono text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-lg transition"
              >
                /{url.shortCode}
              </a>
              <p className="truncate min-w-0 flex-1 text-sm text-neutral-600">
                {url.originalUrl}
              </p>

              {/* Clicks Badge */}
              <span className="shrink-0 text-xs font-medium text-neutral-600 bg-neutral-100 px-3 py-1 rounded-full">
                {url.clicks} {url.clicks === 1 ? "click" : "clicks"}
              </span>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleCopy(url.shortCode, url._id)}
                  className="px-3 py-1.5 text-xs font-semibold text-neutral-700 bg-neutral-100 border border-neutral-200 rounded-lg hover:bg-neutral-200 active:scale-95 transition cursor-pointer"
                >
                  {copiedId === url._id ? "COPIED!" : "COPY"}
                </button>
                <button
                  onClick={() => deleteUrl(url._id)}
                  className="px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 active:scale-95 transition cursor-pointer"
                >
                  DELETE
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}

export default App;