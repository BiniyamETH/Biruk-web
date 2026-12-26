interface CaseStudyProps {
  href: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  problem: string;
  solution: string;
  features: string;
  result: string;
  tags: string[];
}

export function CaseStudy(props: CaseStudyProps) {
  const { href, image, imageAlt, eyebrow, title, tags } = props;
  const facts = [
    { label: 'Problem', text: props.problem },
    { label: 'Solution', text: props.solution },
    { label: 'Features', text: props.features },
    { label: 'Result', text: props.result, highlight: true },
  ];
  return (
    <article className="case-study reveal">
      <a className="case-visual" href={href} target="_blank" rel="noopener">
        <img src={image} alt={imageAlt} width={900} height={468} loading="lazy" decoding="async" />
      </a>
      <div className="case-copy">
        <span className="label">{eyebrow}</span>
        <h3>{title}</h3>
        <div className="case-facts">
          {facts.map(({ label, text, highlight }) => (
            <div className={highlight ? 'case-fact result' : 'case-fact'} key={label}>
              <b>{label}</b>
              <span>{text}</span>
            </div>
          ))}
        </div>
        <div className="case-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <a className="go" href={href} target="_blank" rel="noopener">
          Visit live site →
        </a>
      </div>
    </article>
  );
}
