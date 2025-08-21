// TrackingMap displays a static map image with overlay markers representing
// the shipment route. This component uses absolute positioning to place
// markers on the map based on a percentage of the image dimensions.

"use client";

// Import the static map image. Ensure this file exists in public/images.
import Image from "next/image";

type MapLocation = {
  name: string;
  left: string; // e.g. "30%"
  top: string; // e.g. "65%"
};

interface TrackingMapProps {
  locations: MapLocation[];
}

// Default locations used if none are provided. These coordinates correspond
// roughly to a route from Florida to Texas to New York on the included map.
const defaultLocations: MapLocation[] = [
  { name: "Distribution Center", left: "28%", top: "70%" },
  { name: "Patient", left: "45%", top: "55%" },
  { name: "Laboratory", left: "80%", top: "35%" },
];

export default function TrackingMap({ locations = defaultLocations }: TrackingMapProps) {
  return (
    <div className="relative w-full h-60 md:h-72 rounded-md overflow-hidden">
      <Image src="/images/route_map.png" alt="Shipment route map" fill className="object-cover" />
      {locations.map((loc, idx) => (
        <div
          key={idx}
          className="absolute z-10"
          style={{ left: loc.left, top: loc.top }}
          title={loc.name}
        >
          <div className="h-3 w-3 rounded-full bg-red-500 border-2 border-white"></div>
        </div>
      ))}
    </div>
  );
}