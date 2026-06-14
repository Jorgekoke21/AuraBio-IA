/**
 * Ilustración decorativa de cabecera: formas orgánicas (hojas y cápsulas) en
 * los tonos del sistema. Sustituible por fotografía real colocando una imagen
 * en apps/web/public y cambiando este componente, sin tocar el layout del hero.
 */
export function HeroBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 640"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* hoja grande superior derecha */}
      <path
        d="M1180 -40 C1320 40 1400 180 1380 320 C1240 300 1140 200 1120 80 C1112 36 1130 -16 1180 -40 Z"
        fill="var(--primary-fixed)"
        opacity="0.5"
      />
      <path
        d="M1180 -40 C1240 60 1300 180 1380 320"
        fill="none"
        stroke="var(--primary)"
        strokeOpacity="0.12"
        strokeWidth="3"
      />
      {/* hoja media derecha */}
      <path
        d="M1330 380 C1430 420 1470 520 1450 620 C1350 600 1290 520 1280 440 C1276 412 1294 388 1330 380 Z"
        fill="var(--primary-fixed)"
        opacity="0.35"
      />
      {/* cápsulas flotantes */}
      <g opacity="0.55">
        <rect x="1040" y="420" width="86" height="36" rx="18" fill="var(--clinical-white)" stroke="var(--outline-variant)" />
        <path d="M1083 420 a18 18 0 0 1 0 36 h-43 a18 18 0 0 1 0 -36 Z" fill="var(--primary-fixed)" />
      </g>
      <g opacity="0.45" transform="rotate(-18 1210 520)">
        <rect x="1170" y="500" width="74" height="32" rx="16" fill="var(--clinical-white)" stroke="var(--outline-variant)" />
        <path d="M1207 500 a16 16 0 0 1 0 32 h-37 a16 16 0 0 1 0 -32 Z" fill="var(--accent-gold)" opacity="0.8" />
      </g>
      <circle cx="1010" cy="120" r="7" fill="var(--secondary)" opacity="0.25" />
      <circle cx="1090" cy="320" r="5" fill="var(--leaf-green)" opacity="0.3" />
      <circle cx="1260" cy="240" r="9" fill="var(--secondary)" opacity="0.15" />
      {/* trazos sutiles lado izquierdo */}
      <path d="M-60 540 C120 480 260 520 380 620" fill="none" stroke="var(--primary)" strokeOpacity="0.08" strokeWidth="3" />
      <circle cx="120" cy="100" r="6" fill="var(--leaf-green)" opacity="0.2" />
    </svg>
  );
}
