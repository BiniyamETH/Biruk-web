interface StoryCardProps {
  tag: string;
  title: string;
  problem: string;
  build: string;
  benefit: string;
}

export function StoryCard({ tag, title, problem, build, benefit }: StoryCardProps) {
  return (
    <div className="story-card">
      <span className="num">{tag}</span>
      <h3>{title}</h3>
      <div className="story-row problem">
        <b>Common problem</b>
        <p>{problem}</p>
      </div>
      <div className="story-arrow">↓</div>
      <div className="story-row built">
        <b>Typical build</b>
        <p>{build}</p>
      </div>
      <div className="story-arrow">↓</div>
      <div className="story-row result">
        <b>Business benefit</b>
        <p>{benefit}</p>
      </div>
    </div>
  );
}
