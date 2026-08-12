export function formatCurrency(value: number, frequency = "day") {
  return `$${value.toLocaleString("en-US")}/${frequency}`;
}

export function categoryToPath(category: string) {
  return category.toLowerCase().replace(/\s+/g, "-");
}