import React from "react";
import {
  Zap, Camera, Tv, Droplets, Flame, Settings
} from "lucide-react";
import "./ServiceIcons.css";

const items = [
  { icon: Zap, name: "Electrical" },
  { icon: Camera, name: "CCTV" },
  { icon: Tv, name: "TV Fitting" },
  { icon: Droplets, name: "Geyser" },
  { icon: Flame, name: "Fire Alarm" },
  { icon: Settings, name: "AMC" }
];

export default function ServiceIcons() {
  return (
    <div className="service-shortcuts">
      {items.map(({ icon: Icon, name }) => (
        <a href="#services" className="shortcut" key={name}>
          <div className="shortcut-circle">
            <Icon size={27} strokeWidth={1.6} />
          </div>
          <span>{name}</span>
        </a>
      ))}
    </div>
  );
}