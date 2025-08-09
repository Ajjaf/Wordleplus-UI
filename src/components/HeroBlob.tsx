

export default function HeroBlob() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-28 flex justify-center -z-10">
      <svg
        className="w-[500px] max-w-[80vw] h-auto opacity-30"
        viewBox="0 0 800 600"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Decorative background blob"
      >
        <defs>
          <linearGradient id="blobGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(210 80% 90%)" />
            <stop offset="50%" stopColor="hsl(54 60% 88%)" />
            <stop offset="100%" stopColor="hsl(210 70% 85%)" />
          </linearGradient>
        </defs>
        <path
          d="M629.9,352.3c-10.9,107.5-124.7,189.8-238.1,197.8c-113.3,8-208.6-49.9-258.6-140.6c-50-90.7-54.6-214.3,15.3-289.6 c69.9-75.2,215.1-102.2,327.6-69.2C588.6,84,640.8,244.8,629.9,352.3z"
          fill="url(#blobGradient)"
        />
      </svg>
    </div>
  );
}
