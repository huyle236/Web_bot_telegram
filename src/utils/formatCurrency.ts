export function formatVndShort(value: number) {
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    return `${Number.isInteger(millions) ? millions.toFixed(0) : millions.toFixed(1)}tr`;
  }

  return new Intl.NumberFormat("vi-VN").format(value);
}

export function formatVndPerMonth(value: number) {
  return `${new Intl.NumberFormat("vi-VN").format(value)} đ/tháng`;
}
