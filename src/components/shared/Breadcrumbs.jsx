import React from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import home from "../../assets/images/icons/home.gif";

const humanize = (text) =>
  text
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

const Breadcrumbs = ({ blogTitle }) => {
  const location = useLocation();
  const { slug } = useParams();

  const pathNames = location.pathname.split("/").filter(Boolean);

  return (
    <div className="flex flex-wrap justify-center items-center gap-2 pb-10 text-gray-300 mt-4">
      <Link
        to="/"
        className="flex items-center gap-1 text-gray-400 hover:text-white"
      >
        <img src={home} className="w-6 h-6" />
        Home
      </Link>

      {pathNames.map((name, index) => {
        const routeTo = `/${pathNames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathNames.length - 1;

        let label = humanize(name);

        // ✅ Replace slug with real blog title
        if (name === slug && blogTitle) {
          label = blogTitle;
        }

        return (
          <span key={routeTo} className="flex items-center gap-2">
            <span>&gt;</span>

            {isLast ? (
              <span className="font-semibold text-white">{label}</span>
            ) : (
              <Link
                to={routeTo}
                className="text-lime-400 hover:text-white"
              >
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </div>
  );
};

export default Breadcrumbs;
