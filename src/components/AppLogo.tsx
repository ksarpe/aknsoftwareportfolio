import Image from "next/image";
import type { Project } from "./projects";

/** A project's app icon as a small rounded square. */
export default function AppLogo({ project, size = 20 }: { project: Project; size?: number }) {
  return (
    <Image
      src={project.logo}
      alt=""
      width={size}
      height={size}
      className="app-logo"
      style={{ width: size, height: size }}
    />
  );
}
