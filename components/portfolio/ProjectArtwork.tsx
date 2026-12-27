type ProjectArtworkProps = { slug: string };

// First moves learned by the Blackjack RL agent: hit, stand, or double.
// One row per dealer card (2 to ace), one column per player total (5 to 20).
const blackjackMoves = [
  'HHHHDDDHSSSSSSSS',
  'HHHHHDDHSSSSSSSS',
  'HHHHDDDSSSSSSSSS',
  'HHHDDDDSSSSSSSSS',
  'HHHDDDDSSSSSSSSS',
  'HHHHHDDHHHHHSSSS',
  'HHHHHDDHHHHHSSSS',
  'HHHHHDDHHHHHSSSS',
  'HHHHHHDHHHHHSSSS',
  'HHHHHHHHHHHHSSSS',
];

export function ProjectArtwork({ slug }: ProjectArtworkProps) {
  if (slug === 'price-monitor') {
    return (
      <div className="project-artwork artwork-price-monitor" aria-hidden="true">
        <img
          src="/projects/price-monitor/dashboard.jpg"
          alt=""
          width={1265}
          height={712}
          loading="lazy"
        />
        <span className="artwork-label">energy / market monitoring</span>
      </div>
    );
  }

  return (
    <div className={`project-artwork artwork-${slug}`} aria-hidden="true">
      <svg
        viewBox="0 0 600 210"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {slug === 'aegis-credit' ? (
          <>
            <path
              className="chart-area"
              d="M0 182C75 182 115 165 157 151S220 128 266 105S329 84 366 61S462 26 600 21V210H0Z"
            />
            <path
              className="chart-line"
              d="M0 182C75 182 115 165 157 151S220 128 266 105S329 84 366 61S462 26 600 21"
            />
            <path
              className="chart-guide"
              d="M0 182L600 21M366 61V210M0 61H600"
            />
            <circle className="chart-point" cx="366" cy="61" r="6" />
            <circle className="chart-halo" cx="366" cy="61" r="16" />
          </>
        ) : slug === 'tailrisk' ? (
          <>
            <path
              className="chart-area"
              d="M0 44L7 44L14 43L21 44L28 44L35 45L42 45L49 47L56 47L64 46L71 47L78 46L85 46L92 46L99 46L106 48L113 49L120 49L127 48L134 55L141 76L148 79L155 86L162 89L169 87L176 86L184 86L191 92L198 95L205 120L212 119L219 127L226 125L233 120L240 153L247 180L254 167L261 158L268 153L275 155L282 144L289 141L296 131L304 126L311 118L318 115L325 110L332 100L339 95L346 90L353 81L360 78L367 78L374 75L381 70L388 65L395 62L402 62L409 61L416 58L424 55L431 54L438 54L445 53L452 51L459 50L466 49L473 50L480 49L487 48L494 48L501 47L508 46L515 46L522 47L529 46L536 45L544 45L551 44L558 46L565 46L572 45L579 50L586 50L593 53L600 53V30H0Z"
            />
            <path
              className="chart-line"
              d="M0 44L7 44L14 43L21 44L28 44L35 45L42 45L49 47L56 47L64 46L71 47L78 46L85 46L92 46L99 46L106 48L113 49L120 49L127 48L134 55L141 76L148 79L155 86L162 89L169 87L176 86L184 86L191 92L198 95L205 120L212 119L219 127L226 125L233 120L240 153L247 180L254 167L261 158L268 153L275 155L282 144L289 141L296 131L304 126L311 118L318 115L325 110L332 100L339 95L346 90L353 81L360 78L367 78L374 75L381 70L388 65L395 62L402 62L409 61L416 58L424 55L431 54L438 54L445 53L452 51L459 50L466 49L473 50L480 49L487 48L494 48L501 47L508 46L515 46L522 47L529 46L536 45L544 45L551 44L558 46L565 46L572 45L579 50L586 50L593 53L600 53"
            />
            <path
              className="chart-guide"
              d="M0 44L7 44L14 44L21 44L28 44L35 44L42 44L49 44L56 44L64 44L71 44L78 44L85 44L92 44L99 44L106 44L113 44L120 44L127 44L134 44L141 44L148 44L155 44L162 44L169 45L176 45L184 45L191 45L198 45L205 49L212 49L219 50L226 50L233 50L240 50L247 56L254 56L261 65L268 65L275 70L282 70L289 70L296 70L304 70L311 70L318 70L325 70L332 70L339 70L346 70L353 70L360 70L367 70L374 70L381 70L388 70L395 70L402 70L409 70L416 70L424 70L431 70L438 70L445 70L452 70L459 70L466 70L473 70L480 70L487 70L494 70L501 70L508 70L515 70L522 70L529 70L536 70L544 70L551 70L558 70L565 70L572 70L579 70L586 70L593 70L600 70"
            />
            <path className="chart-guide" d="M0 30H600" />
          </>
        ) : slug === 'blackjack-rl' ? (
          <>
            {blackjackMoves.flatMap((row, y) =>
              row
                .split('')
                .map((move, x) => (
                  <rect
                    key={`${x}-${y}`}
                    className={
                      move === 'D'
                        ? 'chart-bar highlighted'
                        : move === 'S'
                          ? 'scatter-point'
                          : 'market-item'
                    }
                    x={16 + x * 36}
                    y={10 + y * 19.4}
                    width="28"
                    height="13"
                    rx="2"
                  />
                )),
            )}
          </>
        ) : slug === 'netguard' ? (
          <>
            <path
              className="chart-area"
              d="M0 135L26 141L48 119L73 127L96 143L124 111L144 122L165 30L183 142L211 127L237 136L266 110L291 123L319 146L350 128L375 134L401 64L419 131L447 119L475 140L501 126L528 137L559 114L582 126L600 123V210H0Z"
            />
            <path
              className="chart-line"
              d="M0 135L26 141L48 119L73 127L96 143L124 111L144 122L165 30L183 142L211 127L237 136L266 110L291 123L319 146L350 128L375 134L401 64L419 131L447 119L475 140L501 126L528 137L559 114L582 126L600 123"
            />
            <path className="chart-guide" d="M0 78H600" />
            <circle className="chart-point" cx="165" cy="30" r="5" />
            <circle className="chart-point" cx="401" cy="64" r="5" />
          </>
        ) : slug === 'telco-churn' ? (
          <>
            {[98, 62, 130, 78, 149, 108, 58, 122, 82].map((height, index) => (
              <rect
                key={index}
                className={index === 4 ? 'chart-bar highlighted' : 'chart-bar'}
                x={36 + index * 61}
                y={185 - height}
                width="32"
                height={height}
                rx="5"
              />
            ))}
            <path className="chart-guide" d="M25 185H580M25 105H580" />
          </>
        ) : slug === 'diabetes-prediction' ? (
          <>
            {Array.from({ length: 42 }, (_, index) => (
              <circle
                key={index}
                className={
                  index % 3 === 0 ? 'scatter-point secondary' : 'scatter-point'
                }
                cx={40 + ((index * 73) % 520)}
                cy={30 + ((index * 47) % 150)}
                r={index % 4 === 0 ? 5 : 3.5}
              />
            ))}
            <path
              className="chart-line"
              d="M30 178C160 173 174 107 290 110S418 54 565 30"
            />
          </>
        ) : (
          <>
            <rect
              className="market-window"
              x="110"
              y="25"
              width="380"
              height="180"
              rx="12"
            />
            <path className="chart-guide" d="M110 58H490" />
            <circle className="scatter-point" cx="130" cy="41" r="3" />
            <circle className="scatter-point" cx="142" cy="41" r="3" />
            <circle className="scatter-point" cx="154" cy="41" r="3" />
            {[0, 1, 2].map((index) => (
              <g key={index}>
                <rect
                  className="market-item"
                  x={132 + index * 118}
                  y="78"
                  width="100"
                  height="75"
                  rx="5"
                />
                <path
                  className="chart-line"
                  d={`M${132 + index * 118} 172h60`}
                />
                <path
                  className="chart-guide"
                  d={`M${132 + index * 118} 184h85`}
                />
              </g>
            ))}
          </>
        )}
      </svg>
      <span className="artwork-label">
        {slug === 'aegis-credit'
          ? 'risk / modeling'
          : slug === 'tailrisk'
            ? 'market risk / limits'
            : slug === 'blackjack-rl'
              ? 'decisions / learned strategy'
              : slug === 'netguard'
                ? 'network / anomalies'
                : slug === 'telco-churn'
                  ? 'customer / classification'
                  : slug === 'diabetes-prediction'
                    ? 'data / exploration'
                    : 'product / marketplace'}
      </span>
    </div>
  );
}
