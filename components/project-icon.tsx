import Image from "next/image";

type ProjectIconProps = {
  src: string;
  /** Width and height in pixels. */
  size: number;
  eager?: boolean;
};

/** App-style rounded icon. Decorative: the project name is always next to it. */
export function ProjectIcon({ src, size, eager }: ProjectIconProps) {
  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      className="shrink-0 rounded-[22%] object-cover ring-1 ring-border transition-transform duration-300 motion-safe:group-hover:scale-105 motion-safe:group-hover:-rotate-3"
      style={{ width: size, height: size }}
    />
  );
}
