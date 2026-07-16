const MATRIX = [
  [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1],
  [1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
  [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1],
  [0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1],
  [1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0],
  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1],
  [1, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0],
  [1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1],
];

export function QrPattern({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="QR code to download the Lunar Jewellers app"
      className={className}
    >
      <div className="grid aspect-square grid-cols-[repeat(13,minmax(0,1fr))] gap-[2px] rounded-xl bg-white p-3">
        {MATRIX.flatMap((row, ri) =>
          row.map((cell, ci) => (
            <span
              key={`${ri}-${ci}`}
              className={cell ? "rounded-[1px] bg-primary" : "bg-transparent"}
            />
          ))
        )}
      </div>
    </div>
  );
}
