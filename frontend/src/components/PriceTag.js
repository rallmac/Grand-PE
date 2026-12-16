export default function PriceTag({ price, small = false }) {
  const display =
    price === "Negotiable" || price === "negotiable"
      ? "Negotiable"
      : typeof price === "number"
        ? `₦${price.toLocaleString("en-NG")}`
        : Number.isFinite(Number(price))
          ? `₦${Number(price).toLocaleString("en-NG")}`
          : (price || "Negotiable");

  return (
    <div className={small ? 'text-sm font-medium' : 'text-base font-semibold'}>
      {display}
    </div>
  )
}
