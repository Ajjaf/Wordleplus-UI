export async function validateWord(word: string) {
  const res = await fetch(`/api/validate?word=${encodeURIComponent(word)}`);
  return res.json();
}