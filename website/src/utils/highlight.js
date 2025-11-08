export function highlightText(text, query) {
  if (!query || !text) return text;

  const words = query.trim().split(/\s+/);
  const regex = new RegExp(`(${words.join("|")})`, "gi");

  return text.replace(regex, (match) => `<span class="highlight">${match}</span>`);
}
