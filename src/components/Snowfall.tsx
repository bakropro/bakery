// Лёгкий новогодний снегопад поверх страницы. Не мешает нажатиям.
// Чтобы выключить — уберите <Snowfall /> из App.tsx.

const FLAKES = Array.from({ length: 16 }, (_, i) => {
  // псевдослучайные, но стабильные значения (без мерцания при перерисовке)
  const r = (n: number) => ((Math.sin(i * 9301 + n * 49297) + 1) / 2);
  return {
    left: r(1) * 100, // %
    size: 6 + r(2) * 8, // px
    duration: 10 + r(3) * 12, // s
    delay: -r(4) * 20, // s — сразу «в полёте»
    drift: (r(5) - 0.5) * 60, // px вбок
    opacity: 0.35 + r(6) * 0.35,
  };
});

export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={
            {
              left: `${f.left}%`,
              fontSize: `${f.size}px`,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              opacity: f.opacity,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        >
          ❄
        </span>
      ))}
    </div>
  );
}
