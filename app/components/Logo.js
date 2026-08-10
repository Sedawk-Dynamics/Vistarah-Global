import Image from "next/image";
import logo from "@/public/vistarah-logo-full.png";

export default function Logo({ className }) {
  return (
    <Image
      src={logo}
      alt="Vistarah Global — Moving Trust Across Borders"
      className={className}
      priority
      sizes="(max-width: 820px) 78vw, 420px"
    />
  );
}
