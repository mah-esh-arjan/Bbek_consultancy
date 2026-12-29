import Image from "next/image";

type Props = {
  /** "cf:<image-id>" or a path in /public. Leave empty until the real photo exists. */
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function Photo({ src, alt, className = "aspect-[4/3]", sizes = "(min-width: 768px) 50vw, 100vw", priority }: Props) {
  return (
    <div className={`relative overflow-hidden bg-subtle ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className="object-cover transition-transform duration-700 group-hover:scale-110" />
      ) : (
        <p className="absolute inset-0 grid place-items-center p-4 text-center text-body">Photo to add: {alt}</p>
      )}
    </div>
  );
}
