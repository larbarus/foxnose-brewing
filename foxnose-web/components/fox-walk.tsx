export function FoxWalk() {
  return (
    <div
      className="relative w-full overflow-hidden pointer-events-none"
      style={{ height: "120px" }}
    >
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video
        src="/FOX10s.mp4"
        autoPlay
        muted
        playsInline
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "120px",
          width: "auto",
          animation: "foxSlide 14s linear 0.3s 1 forwards",
        }}
      />
    </div>
  )
}
