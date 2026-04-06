
export default function PricingCard({
  title,
  price,
  buttonText,
  features,
  isPopular,
}: any) {
  return (
    <div className="border p-4 rounded-lg">
      <h2>{title}</h2>
      <p>{price}</p>
      <ul>
        {features.map((f: string, i: number) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
      <button>{buttonText}</button>
      {isPopular && <span>🔥 Popular</span>}
    </div>
  );
}