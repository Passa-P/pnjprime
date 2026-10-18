
export default function FeaturePlaceholderPage({
  title,
  description = 'Fitur ini belum diimplementasikan.',
}) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}
