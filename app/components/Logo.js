// Vistarah Global lockup: mark (navy / gold / teal petals + spark) + wordmark.
// Drop the official artwork at public/logo.svg and swap this out if you prefer the vector file.
export default function Logo({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 118"
      role="img"
      aria-label="Vistarah Global — Moving Trust Across Borders"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g>
        {/* navy left panel */}
        <path d="M8 10h34v98H8z" fill="#0d3350" />
        {/* teal lower petal */}
        <path d="M42 108c0-38 12-64 34-84v58c-13 8-24 15-34 26z" fill="#0e7b6c" />
        {/* gold upper petal */}
        <path d="M42 10h34v14c-13 12-24 25-34 40V10z" fill="#e8a021" />
        <path d="M42 64c10-15 21-28 34-40v22c-13 8-24 15-34 26v-8z" fill="#e8a021" />
        {/* spark */}
        <path
          d="M86 4l3.4 7.6L97 15l-7.6 3.4L86 26l-3.4-7.6L75 15l7.6-3.4z"
          fill="#e8a021"
        />
      </g>
      <text
        x="132"
        y="66"
        fill="currentColor"
        fontFamily="ui-sans-serif, system-ui, 'Segoe UI', Roboto, Arial, sans-serif"
        fontSize="52"
        fontWeight="700"
        letterSpacing="1"
      >
        VISTARAH GLOBAL
      </text>
      <text
        x="134"
        y="100"
        fill="currentColor"
        opacity="0.82"
        fontFamily="ui-sans-serif, system-ui, 'Segoe UI', Roboto, Arial, sans-serif"
        fontSize="17"
        fontWeight="500"
        letterSpacing="6.2"
      >
        MOVING TRUST ACROSS BORDERS
      </text>
    </svg>
  );
}
