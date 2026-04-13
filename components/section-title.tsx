type SectionTitleProps = {
  title: string;
  description: string;
};

export function SectionTitle({ title, description }: SectionTitleProps) {
  return (
    <>
      <h2 className="section-title">{title}</h2>
      <p className="section-copy">{description}</p>
    </>
  );
}
