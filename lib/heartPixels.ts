// A 7x6 pixel heart, shared by the burst effect and the decorations.
export const PIXEL_HEART = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];

export const PIXEL_HEART_PATH = PIXEL_HEART.flatMap((row, y) =>
  [...row].map((cell, x) => (cell === "1" ? `M${x} ${y}h1.05v1.05h-1.05z` : "")),
).join("");
