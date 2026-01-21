import { useEffect, useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export default function ContactPopup({ onClose }) {
  const form = useRef();
  //const location = useLocation();
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();

    try {
      await emailjs.sendForm(
        "service_jd3dz9w",
        "template_oswy7or",
        form.current,
        "Up7RWFJekgJdeVqIp"
      );

      const formData = new FormData(form.current);
      const payload = Object.fromEntries(formData.entries());

      await fetch(`${import.meta.env.VITE_BASE_URL}/api/contact-messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      alert("Message sent successfully!");
      form.current.reset();
      onClose();
    } catch (error) {
      console.error(error);
      alert("Failed to send message.");
    }
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center px-3">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Popup */}
      <div className="relative z-10 w-full max-w-md rounded-xl bg-gradient-to-tl 
      from-gray-300 via-black/30 to-gray-300  p-5 sm:p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-xl font-bold text-red-500 hover:text-white dark:hover:text-white"
        >
          ✕
        </button>

        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-black text-center">
          Contact Us
        </h2>

        <form ref={form} onSubmit={sendEmail} className="space-y-3 p-8">
          <div className="relative">
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              className="peer w-full rounded-md bg-white shadow-md px-4 py-2 
outline-none focus:outline-none focus:ring-0 focus:border-gray-500"
            />
            <span className="absolute left-0 bottom-0 h-[2px] w-0 
              bg-yellow-400 transition-all duration-300 peer-focus:w-full"></span>
          </div>


          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="peer w-full rounded-md bg-white shadow-md px-4 py-2 
outline-none focus:outline-none focus:ring-0 focus:border-gray-500"
          />

          <input
            type="number"
            name="phone"
            placeholder="Mobile No"
            required
            className="peer w-full rounded-md bg-white shadow-md px-4 py-2 
outline-none focus:outline-none focus:ring-0 focus:border-gray-500"
          />

          <select
            name="service"
            required
            className="peer w-full rounded-md bg-white shadow-md px-4 py-2 
outline-none focus:outline-none focus:ring-0 focus:border-gray-500"
          >
            <option value="">
              Select Service
            </option>
            <option value="IT Services">IT Services</option>
            <option value="Branding and Marketing Solutions">
              Branding & Marketing Solutions
            </option>
            <option value="HR Solutions">HR Solutions</option>
            <option value="Careers">Careers</option>
          </select>

          <textarea
            name="message"
            placeholder="Message"
            rows="4"
            required
            className="peer w-full rounded-md bg-white shadow-md px-4 py-2 
outline-none focus:outline-none focus:ring-0 focus:border-gray-500"
          />

          <button
            type="submit"
            className="w-full rounded-md bg-lime-400 shadow-lg py-2 font-semibold text-black hover:bg-lime-500 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
