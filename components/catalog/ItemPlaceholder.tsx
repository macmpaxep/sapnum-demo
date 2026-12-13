// Shown instead of a photo when a catalog item has no image: a soft tile with a
// package icon and the item's category so the grid doesn't show empty blocks.
export default function ItemPlaceholder({
  category,
  size = "card",
}: {
  category?: string | null;
  size?: "card" | "large";
}) {
  const large = size === "large";
  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-200 text-neutral-400 dark:from-panel dark:via-panel dark:to-line dark:text-neutral-500 ${large ? "min-h-[320px] rounded-lg" : ""}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={large ? "h-16 w-16" : "h-9 w-9"}
      >
        <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
        <path d="m3 8 9 5 9-5M12 13v8" />
      </svg>
      {category && (
        <span className={`max-w-[85%] truncate text-center font-medium uppercase tracking-wide ${large ? "text-xs" : "text-[10px]"}`}>
          {category}
        </span>
      )}
    </div>
  );
}
