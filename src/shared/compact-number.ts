export function compactNumber(number: number): string {
  let i = 0;
  const units = ["", "k", "m", "b", "t"];
  while (number > 1000 && i < units.length - 1) {
    number -= number % 1000;
    number /= 1000;
    i++;
  }
  return number + units[i] + (i > 0 ? "+" : "");
}
