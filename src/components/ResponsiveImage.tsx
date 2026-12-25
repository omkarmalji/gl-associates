import { useContext, type CSSProperties, type ImgHTMLAttributes } from "react";
import type { ProjectImage } from "../data";
import { ImageReadiness } from "./imageReadiness";

type ResponsiveImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "alt"> & {
  image: ProjectImage;
  eager?: boolean;
};

/**
 * Photos that cover a full-height frame. On a portrait screen the height decides
 * how large the photo is drawn, so plain 100vw would pick a file that looks soft.
 */
export const COVER_SIZES = "max(100vw, 134vh)";

export function ResponsiveImage({ image, eager = false, className = "", sizes = "100vw", ...props }: ResponsiveImageProps) {
  const ready = useContext(ImageReadiness);
  const style = {
    objectPosition: image.position,
    objectFit: image.contain ? "contain" : "cover",
    ...(props.style ?? {}),
  } as CSSProperties;

  return (
    <img
      {...props}
      className={className}
      sizes={sizes}
      srcSet={ready ? image.srcSet : undefined}
      src={ready ? image.src : undefined}
      alt={image.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      style={style}
    />
  );
}
