type Props = {
  id: string;
  time: string;
  sentence: string;
  confidence: number;
  duration: string;
};

export default function TranscriptRow({
  id,
  time,
  sentence,
  confidence,
  duration,
}: Props) {
  return (
    <tr className="border-b hover:bg-gray-50 transition">
      <td className="p-3 text-gray-500">{id}</td>
      <td className="p-3">{time}</td>
      <td className="p-3">{sentence}</td>
      <td className="p-3">
        <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-sm">
          {confidence}%
        </span>
      </td>
      <td className="p-3">{duration}</td>
      <td className="p-3">
        <button className="border px-3 py-1 rounded-lg hover:bg-gray-100">
          View
        </button>
      </td>
    </tr>
  );
}