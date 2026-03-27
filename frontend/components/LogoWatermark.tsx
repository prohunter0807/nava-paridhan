export default function LogoWatermark() {
  return (
    <div className="pointer-events-none select-none fixed inset-0 z-0">
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <img
          src="/logo-bg.svg"
          alt="Watermark Logo"
          className="w-[65vw] max-w-xl lg:max-w-2xl lg:w-[740px] transition-opacity"
          style={{ objectFit: 'contain' }}
          draggable={false}
        />
      </div>
    </div>
  );
}