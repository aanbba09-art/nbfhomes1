

export function LogoSvg({ className }: { className?: string }) {
  return (
    <img
      src="/logo.png"
      alt="NBFHOMES Logo"
      width={75}
      height={25}
      className={className}
      style={{ objectFit: 'contain' }}
    />
  );
}
