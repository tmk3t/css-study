import { useEffect, useRef } from "react";
import useEventListener from "./hooks/useEventListener";

function ZoomingImage() {
  const zoomRef = useRef<HTMLDivElement | null>(null);
  const onScroll = (e: Event) => {
    const vh = window.innerHeight / 100;
    const scrollTop = document.documentElement.scrollTop;
    const start = 100 * vh;
    const stop = 200 * vh;
    if (scrollTop > start && scrollTop < stop) {
      const scale = Math.max(2.2 - (scrollTop - start) / 500, 1);
      if (!zoomRef || !zoomRef.current) return;
      zoomRef.current.style.transform = `scale(${scale})`;
    }
  };
  useEventListener("scroll", onScroll);
  // 反応しない
  // useEventListener("scroll", onScroll, zoomRef);

  return (
    <div className="">
      <section className="top"></section>
      <section className="h-[200vh]">
        <div
          style={{
            transform:"scale(2.2)",
            willChange: "transform",
          }}
          className="zoom sticky top-[20vh] w-full"
          ref={zoomRef}
        >
          <img
            id="zoom"
            src="https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F5b8fd21c9bd74e9cb07b8a44c1e93649"
          />
        </div>
      </section>
      <section className="bottom"></section>
    </div>
  );
}

export default ZoomingImage;
