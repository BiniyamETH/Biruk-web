interface ConceptCardProps {
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  tag: string;
  title: string;
}

export function ConceptCard({ image, imageAlt, width, height, tag, title }: ConceptCardProps) {
  return (
    <figure className="card shot-card concept-card">
      <span className="shot">
        <img
          src={image}
          alt={imageAlt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
      </span>
      <figcaption>
        <span className="num">{tag}</span>
        <h3>{title}</h3>
      </figcaption>
    </figure>
  );
}
