type ProjectArtworkProps = { slug: string };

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
              d="M0 50L9 47L17 47L26 45L34 44L43 44L51 44L60 44L69 44L77 45L86 44L94 45L103 48L111 47L120 45L129 44L137 44L146 44L154 46L163 47L171 45L180 45L189 44L197 44L206 53L214 56L223 50L231 48L240 46L249 45L257 67L266 85L274 78L283 79L291 109L300 157L309 128L317 110L326 96L334 96L343 81L351 71L360 70L369 67L377 68L386 61L394 68L403 62L411 55L420 62L429 59L437 54L446 50L454 47L463 46L471 50L480 76L489 66L497 60L506 69L514 60L523 58L531 54L540 51L549 48L557 52L566 52L574 49L583 47L591 46L600 48V38H0Z"
            />
            <path
              className="chart-line"
              d="M0 50L9 47L17 47L26 45L34 44L43 44L51 44L60 44L69 44L77 45L86 44L94 45L103 48L111 47L120 45L129 44L137 44L146 44L154 46L163 47L171 45L180 45L189 44L197 44L206 53L214 56L223 50L231 48L240 46L249 45L257 67L266 85L274 78L283 79L291 109L300 157L309 128L317 110L326 96L334 96L343 81L351 71L360 70L369 67L377 68L386 61L394 68L403 62L411 55L420 62L429 59L437 54L446 50L454 47L463 46L471 50L480 76L489 66L497 60L506 69L514 60L523 58L531 54L540 51L549 48L557 52L566 52L574 49L583 47L591 46L600 48"
            />
            <path
              className="chart-guide"
              d="M0 53L9 53L17 53L26 53L34 53L43 53L51 53L60 53L69 53L77 53L86 53L94 53L103 53L111 53L120 53L129 53L137 53L146 53L154 53L163 53L171 53L180 53L189 53L197 53L206 53L214 53L223 51L231 51L240 51L249 51L257 53L266 53L274 53L283 53L291 54L300 55L309 60L317 60L326 60L334 61L343 61L351 61L360 61L369 61L377 61L386 61L394 61L403 61L411 61L420 61L429 61L437 61L446 61L454 61L463 61L471 61L480 62L489 62L497 62L506 62L514 62L523 62L531 62L540 62L549 62L557 62L566 62L574 62L583 62L591 62L600 62"
            />
            <path className="chart-guide" d="M0 38H600" />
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
