import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const socials = [
  {
    icon: <IoClose />,
    link: "#",
    label: "Close",
  },
  {
    icon: <FaLinkedinIn />,
    link: "https://www.linkedin.com/company/yourpage",
    label: "LinkedIn",
  },
  {
    icon: <FaInstagram />,
    link: "https://www.instagram.com/yourpage",
    label: "Instagram",
  },
  {
    icon: <FaFacebookF />,
    link: "https://www.facebook.com/yourpage",
    label: "Facebook",
  },
];

export default function Social() {
  return (
    <div className="flex gap-3">
      {socials.map((item, i) => (
        <a
          key={i}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          className="w-8 h-8 sm:w-10 sm:h-10
            bg-gray-900/80 hover:bg-lime-400 hover:text-black
            transition text-white rounded-full
            flex items-center justify-center cursor-pointer"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
