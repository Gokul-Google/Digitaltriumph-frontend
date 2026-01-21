import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Iconthrowable = () => {
  const iconsContainerRef = useRef(null);

// useEffect(() => {
//   const ctx = gsap.context(() => {
//     const icons = gsap.utils.toArray(".floating-icon");
//     const container = iconsContainerRef.current;
//     if (!container) return;

//     const containerWidth = container.offsetWidth;
//     const containerHeight = container.offsetHeight;

//     // ---------------------------
//     // Function to get all current positions
//     // ---------------------------
//     const getCurrentPlaced = () => {
//       return icons.map((el) => {
//         const transform = gsap.getProperty(el, "x");
//         const x = Number(transform) || 0;
//         const y = Number(gsap.getProperty(el, "y")) || 0;
//         return {
//           el,
//           x,
//           y,
//           w: el.offsetWidth,
//           h: el.offsetHeight,
//         };
//       });
//     };

//     // ---------------------------
//     // Collision check
//     // ---------------------------
//     const noOverlap = (x, y, w, h, placed) => {
//       return !placed.some((p) => {
//         return !(
//           x + w < p.x ||
//           x > p.x + p.w ||
//           y + h < p.y ||
//           y > p.y + p.h
//         );
//       });
//     };

//     // ---------------------------
//     // Safe position generator
//     // ---------------------------
//   const getSafePosition = (icon, ignoreEl = null) => {
//   const w = icon.offsetWidth;
//   const h = icon.offsetHeight;
//   const padding = 12;

//   const placed = getCurrentPlaced().filter(p => p.el !== ignoreEl);

//   let best = null;
//   let minOverlap = Infinity;

//   for (let i = 0; i < 300; i++) {
//     const x = gsap.utils.random(
//       padding,
//       containerWidth - w - padding
//     );
//     const y = gsap.utils.random(
//       padding,
//       containerHeight - h - padding
//     );

//     let overlapArea = 0;

//     for (const p of placed) {
//       const ox = Math.max(
//         0,
//         Math.min(x + w, p.x + p.w) - Math.max(x, p.x)
//       );
//       const oy = Math.max(
//         0,
//         Math.min(y + h, p.y + p.h) - Math.max(y, p.y)
//       );

//       overlapArea += ox * oy;

//       // early break if worse than best
//       if (overlapArea >= minOverlap) break;
//     }

//     if (overlapArea === 0) return { x, y };

//     if (overlapArea < minOverlap) {
//       minOverlap = overlapArea;
//       best = { x, y };
//     }
//   }

//   // fallback: least overlap (never snaps to 0,0)
//   return best;
// };



//     // ---------------------------
//     // INITIAL DROP (non-overlapping)
//     // ---------------------------
//     icons.forEach((icon) => {
//   const handleClick = () => throwIcon(icon);
//   icon.__throwHandler = handleClick;
//   icon.addEventListener("click", handleClick);
// });

// return () => {
//   icons.forEach((icon) => {
//     icon.removeEventListener("click", icon.__throwHandler);
//   });
// };

//     // ---------------------------
//     // THROW (non-overlapping)
//     // ---------------------------
//     const throwIcon = (icon) => {
//       const { x, y } = getSafePosition(icon, icon);

//       gsap.to(icon, {
//         x,
//         y,
//         duration: 0.6,
//         ease: "back.out(1.4)",
//       });
//     };

//     icons.forEach((icon) => {
//       icon.addEventListener("click", () => throwIcon(icon));
//     });

//     return () =>
//       icons.forEach((icon) =>
//         icon.removeEventListener("click", () => throwIcon(icon))
//       );
//   });

//   return () => ctx.revert();
// }, []);

useEffect(() => {
  const ctx = gsap.context(() => {
    const icons = gsap.utils.toArray(".floating-icon");
    const container = iconsContainerRef.current;
    if (!container || !icons.length) return;

    const padding = 12;
    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;

    // store placed icons (single source of truth)
    const placed = [];

    // ---------------------------
    // collision check
    // ---------------------------
    const hasOverlap = (x, y, w, h) => {
      return placed.some(p =>
        !(
          x + w < p.x ||
          x > p.x + p.w ||
          y + h < p.y ||
          y > p.y + p.h
        )
      );
    };

    // ---------------------------
    // safe position finder
    // ---------------------------
    const getSafePosition = (icon) => {
      const w = icon.offsetWidth;
      const h = icon.offsetHeight;

      let best = null;
      let minOverlap = Infinity;

      for (let i = 0; i < 300; i++) {
        const x = gsap.utils.random(
          padding,
          containerWidth - w - padding
        );
        const y = gsap.utils.random(
          padding,
          containerHeight - h - padding
        );

        let overlap = 0;

        for (const p of placed) {
          const ox =
            Math.max(0, Math.min(x + w, p.x + p.w) - Math.max(x, p.x));
          const oy =
            Math.max(0, Math.min(y + h, p.y + p.h) - Math.max(y, p.y));
          overlap += ox * oy;
          if (overlap >= minOverlap) break;
        }

        if (overlap === 0) return { x, y };
        if (overlap < minOverlap) {
          minOverlap = overlap;
          best = { x, y };
        }
      }

      return best; // fallback = least overlap
    };

    // ---------------------------
    // INITIAL DROP (smooth, no overlap)
    // ---------------------------
    gsap.set(icons, { opacity: 0, scale: 0.5 });

    icons.forEach((icon, i) => {
      const pos = getSafePosition(icon);

      placed.push({
        el: icon,
        x: pos.x,
        y: pos.y,
        w: icon.offsetWidth,
        h: icon.offsetHeight,
      });

      gsap.to(icon, {
        x: pos.x,
        y: pos.y,
        opacity: 1,
        scale: 1,
        duration: 0.7,
        delay: i * 0.05, // staggered natural drop
        ease: "back.out(1.4)",
      });
    });

    // ---------------------------
    // THROW (re-position without overlap)
    // ---------------------------
    const throwIcon = (icon) => {
      const idx = placed.findIndex(p => p.el === icon);
      if (idx !== -1) placed.splice(idx, 1);

      const pos = getSafePosition(icon);

      placed.push({
        el: icon,
        x: pos.x,
        y: pos.y,
        w: icon.offsetWidth,
        h: icon.offsetHeight,
      });

      gsap.to(icon, {
        x: pos.x,
        y: pos.y,
        duration: 0.6,
        ease: "back.out(1.4)",
      });
    };

    icons.forEach(icon => {
      icon.__throwHandler = () => throwIcon(icon);
      icon.addEventListener("click", icon.__throwHandler);
    });

    return () => {
      icons.forEach(icon =>
        icon.removeEventListener("click", icon.__throwHandler)
      );
    };
  });

  return () => ctx.revert();
}, []);
  

return (
    <div
    ref={iconsContainerRef}
    className="relative w-full overflow-hidden
               h-[350px] sm:h-[420px] lg:h-[500px]"
      //style={{ position: "relative", width: "100%", height: "500px", overflow: "hidden" }}
    >
      {[
    { name: "Slack", img: "../src/assets/images/icons/slack.png" },
    { name: "SendGrid", img: "../src/assets/images/icons/sendgrid.png" },
    { name: "Dropbox", img: "../src/assets/images/icons/dropbox.png" },
    { name: "Zoom", img: "../src/assets/images/icons/zoom.png" },
    { name: "Gitlab", img: "../src/assets/images/icons/gitlab.png" },
    { name: "Microsoft", img: "../src/assets/images/icons/Microsoft.png" },
    { name: "ClickUp", img: "../src/assets/images/icons/clickup.png" },
    { name: "Notion", img: "../src/assets/images/icons/notion.png" },
    { name: "OVH", img: "../src/assets/images/icons/ovh.webp" },
  ].map((item, i) => (
        <div
          key={i}
             className="
          floating-icon absolute
          flex items-center justify-center rounded-2xl
          bg-black text-white shadow-lg
          p-2 sm:p-3 lg:p-4
        "
         // className="floating-icon"
          // style={{
          //   position: "absolute",
          //   // width: 50,
          //   // height: 50,
          //   padding:'35px, 30px',
          //   backgroundColor: "black",
          //   color: "white",
          //   display: "flex",
          //   alignItems: "center",
          //   justifyContent: "center",
          //   borderRadius: "30px",
          // }}
        >
            <img src={item.img} alt={item.name} 
             className="
            w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12
             mx-2
          "
            //className="w-12 px-2 py-2 h-12 mx-3 text-2xl"
             />
      <span 
      className="
            text-sm sm:text-base lg:text-2xl
            px-2 sm:px-3 lg:px-5 whitespace-nowrap
          "
      //className='text-[35px] px-5'
      >{item.name}</span>
          
        </div>
      ))}
    </div>
  );
};

export default Iconthrowable;
