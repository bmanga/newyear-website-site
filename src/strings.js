// All user-facing text lives here so it can be translated in one place.
// Placeholders use {name} style and are filled in with fmt().
export const STRINGS = {
  title: "New Year 2027",
  intro: "A little surprise is waiting for you",
  open: "Tap to open",
  strike: "The clock is striking midnight…",
  countdown: "Bell {n} of 12",
  greeting: "Happy New Year 2027!",
  greetingFrom: "With love from {name}",
  wish: "Their wish for you",
  share: "Share this surprise",
  shareTitle: "New Year 2027",
  shareText: "I sent you a New Year surprise",
  copied: "Link copied",
  again: "Watch again",
  footer: "Tap the sky to launch more fireworks",
};

export function fmt(template, vars = {}) {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match,
  );
}
