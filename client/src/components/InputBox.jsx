export default function InputBox({ text, setText }) {
  return (
    <textarea
      rows="6"
      className="w-full bg-transparent border border-white/10 rounded-xl p-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Paste article, notes, or blog here..."
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  );
}
