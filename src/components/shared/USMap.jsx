import { useState } from "react";

import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

  
const markers = [
  {
    name: "India",
    coordinates: [78.9629, 20.5937],
    color: "#ef4444", // red
  },
  {
    name: "Middle East",
    coordinates: [45, 24],
    color: "#3b82f6", // blue
  },
  {
    name: "Southeast Asia",
    coordinates: [103.8198, 1.3521],
    color: "#22c55e", // green
  },
  {
    name: "Europe",
    coordinates: [10.4515, 51.1657],
    color: "#eab308", // yellow
  },
];

export default function USMap() {
  const [tooltip, setTooltip] = useState("");
  const [position, setPosition] = useState({ x: 0, y: 0 });

  return (
    <div className="relative w-full h-[420px] rounded-xl p-4 ">

      {/* Tooltip following cursor */}
      {tooltip && (
        <div
  className="
    absolute z-50
    bg-black/80 text-white text-xs
    px-2 py-1 rounded
    pointer-events-none
    transition-transform duration-75
  "
  style={{
    left: position.x,
    top: position.y,
    transform: "translate(6px, -12px)",
  }}
>
          {tooltip}
        </div>
      )}

      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 160 }}
        width={800}
        height={600}
        style={{ width: "100%", height: "100%" }}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                
                onMouseEnter={(e) => {
                  setTooltip(geo.properties.name);
                  setPosition({ x: e.clientX, y: e.clientY });
                }}
                onMouseMove={(e) =>
                  setPosition({ x: e.clientX, y: e.clientY })
                }
                onMouseLeave={() => setTooltip("")}
                className="
                  fill-slate-300
                  hover:fill-orange-300
                  transition-colors
                  outline-none
                  cursor-pointer
                "
              />
            ))
          }
        </Geographies>
        {/* Pins */}
       {/* Pins */}
        {markers.map(({ name, coordinates, color }) => (
          <Marker key={name} coordinates={coordinates}>
            <circle
              r={7}
              fill={color}
              stroke="#fff"
              strokeWidth={2}
              className="cursor-pointer"
            />
          </Marker>
        ))}
      </ComposableMap>
    </div>
  );
}
