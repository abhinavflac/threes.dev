export function FrameCorners({ top = true, bottom = true }: { top?: boolean; bottom?: boolean }) {
  const cornerClass = "absolute z-10 size-3 border border-white/10 bg-[#050505] sm:size-5";

  return (
    <>
      {top && (
        <>
          <span
            className={`${cornerClass} left-0 top-0 -translate-x-1.5 -translate-y-1.5 sm:-translate-x-2.5 sm:-translate-y-2.5`}
          />
          <span
            className={`${cornerClass} right-0 top-0 translate-x-1.5 -translate-y-1.5 sm:translate-x-2.5 sm:-translate-y-2.5`}
          />
        </>
      )}
      {bottom && (
        <>
          <span
            className={`${cornerClass} bottom-0 left-0 -translate-x-1.5 translate-y-1.5 sm:-translate-x-2.5 sm:translate-y-2.5`}
          />
          <span
            className={`${cornerClass} bottom-0 right-0 translate-x-1.5 translate-y-1.5 sm:translate-x-2.5 sm:translate-y-2.5`}
          />
        </>
      )}
    </>
  );
}
