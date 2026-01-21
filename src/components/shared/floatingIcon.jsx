import React, { useState } from 'react'


import { MessageCircle, MessageSquareMore, MessageCircleMore } from 'lucide-react';
import SlackChat from "./SlackChat";

const FloatingIcon = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [openSlack, setOpenSlack] = useState(false);
  // const openChat = () => {
  //   if (window.Tawk_API?.maximize) {
  //     window.Tawk_API.maximize();
  //   } else {
  //     console.warn("Tawk not loaded yet");
  //   }
  // };
  // const [open, setOpen] = useState(false);
  return (
    <>
      {/* Slack Chat Popup */}
      {openSlack && <SlackChat onClose={() => setOpenSlack(false)} />}

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50">
        {openMenu && (
          <div className="flex flex-col gap-3 mb-3">

            {/* WhatsApp */}
            <a
              href="https://web.whatsapp.com/send?phone=+919150564053&text=Hi%20Digital%20Triumph!"
              target="_blank"
              className="bg-green-500 text-white p-4 rounded-full shadow-lg"
            >
              <MessageCircle size={26} />
            </a>

            {/* Slack */}
            <button
              onClick={() => {
                setOpenSlack(true);
                setOpenMenu(false);
              }}
              className="bg-blue-600 text-white p-4 rounded-full shadow-lg"
            >
              <MessageSquareMore size={26} />
            </button>
          </div>
        )}

        {/* Main Toggle Button */}
        <button
          onClick={() => setOpenMenu(!openMenu)}
          className="bg-black text-white p-4 rounded-full shadow-xl hover:scale-110 transition"
        >
          <MessageCircleMore size={26} />
        </button>
      </div>
    </>
  );
};

export default FloatingIcon;