// src/components/TawkChat.jsx
import { useEffect } from "react";

export default function TawkChat() {
  useEffect(() => {
    // If script already loaded, do nothing
    if (window.Tawk_API && window.Tawk_API.maximize) return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_API.onLoad = function () {
      window.Tawk_API.hideWidget(); // hide default bubble
    };

    const script = document.createElement("script");
    script.src =
      "https://embed.tawk.to/61025ab6d6e7610a49ad8739/1jceqanq4";
    script.async = true;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");

    document.body.appendChild(script);
  }, []);

  return null;
}
