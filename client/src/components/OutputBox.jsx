export default function OutputBox({ summary }) {
  if (!summary) return null;

  return (
    <div className="mt-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 shadow-lg">
      <h2 className="text-lg sm:text-xl font-semibold mb-3">Summary</h2>
      <p className="text-gray-200 text-sm sm:text-base whitespace-pre-line leading-relaxed">
        {summary}
      </p>
    </div>
  );
}
