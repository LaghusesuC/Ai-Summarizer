export default function SummaryOptions({ style, setStyle }) {
  return (
    <select
      className="flex-1 bg-black border border-white/10 rounded-xl p-2 text-sm sm:text-base"
      value={style}
      onChange={(e) => setStyle(e.target.value)}
    >
      <option value="bullet">📌 Bullet Points</option>
      <option value="simple">🎓 Simple</option>
      <option value="executive">📰 Executive</option>
      <option value="tamil">📰 Convert into Tamil</option>
    </select>
  );
}
