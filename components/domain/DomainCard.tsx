type Props = {
  title: string;
  description: string;
  features: string[];
  active: boolean;
  onClick: () => void;
};

export default function DomainCard({
  title,
  description,
  features,
  active,
  onClick,
}: Props) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer rounded-2xl border p-6 transition ${
        active
          ? "border-blue-600 bg-blue-50"
          : "border-gray-200 hover:shadow-md"
      }`}
    >
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-500 mb-4">{description}</p>

      <ul className="space-y-2">
        {features.map((f, i) => (
          <li key={i} className="text-sm text-gray-700">
            ✓ {f}
          </li>
        ))}
      </ul>

      {active && (
        <p className="mt-4 text-blue-600 font-medium">
          ✓ Active Mode
        </p>
      )}
    </div>
  );
}