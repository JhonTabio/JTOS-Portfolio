import { useEffect, useRef, useState } from "react";

const SIZE = 480;
const COLS = 48;
const ROWS = 30;
const RAMP = " .:-=+*#%@";

export type PortraitAnimation = {
  vertical: "top-to-bottom" | "bottom-to-top";
  horizontal: "left-to-right" | "right-to-left";
  typingMs: number;
  holdMs: number;
  fadeMs: number;
};

type Glyph = { char: string; x: number; y: number };

function sampleAscii(image: HTMLImageElement, animation: PortraitAnimation): Glyph[]
{
  const sample = document.createElement("canvas");
  sample.width = COLS;
  sample.height = ROWS;

  const pixels = sample.getContext("2d");

  if (!pixels || !image.naturalWidth || !image.naturalHeight) throw new Error("Canvas sampling unavailable");

  const side = Math.min(image.naturalWidth, image.naturalHeight);

  pixels.fillStyle = "#131516";
  pixels.fillRect(0, 0, COLS, ROWS);
  pixels.drawImage(image, (image.naturalWidth - side) / 2,
    (image.naturalHeight - side) / 2, side, side, 0, 0, COLS, ROWS);

  const { data } = pixels.getImageData(0, 0, COLS, ROWS);
  const glyphs: Glyph[] = [];

  // Row order and character order are independently configurable
  for (let row = 0; row < ROWS; row++)
  {
    const y = animation.vertical === "bottom-to-top" ? ROWS - 1 - row : row;

    for (let col = 0; col < COLS; col++)
    {
      const x = animation.horizontal === "right-to-left" ? COLS - 1 - col : col;
      const i = (y * COLS + x) * 4;
      const light = (data[i] * .2126 + data[i + 1] * .7152 + data[i + 2] * .0722) / 255;

      glyphs.push({ char: RAMP[Math.round(light * (RAMP.length - 1))],
        x: (x + .5) * SIZE / COLS, y: (y + .5) * SIZE / ROWS });
    }
  }
  return glyphs;
}

function Portrait({ src, name, animation }: { src: string; name: string; animation: PortraitAnimation })
{
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [phase, setPhase] = useState<"loading" | "typing" | "fading" | "plain">("loading");

  useEffect(() => {
    if (!loaded || failed || !image.current || !canvas.current) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let timer = 0;
    let cancelled = false;

    const finish = () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      setPhase("plain");
    };

    const motionChanged = () => { if (media.matches) finish(); };

    if (media.matches) { finish(); return; }

    media.addEventListener("change", motionChanged);

    try
    {
      const output = canvas.current.getContext("2d");

      if (!output) throw new Error("Canvas drawing unavailable");

      const glyphs = sampleAscii(image.current, animation);

      output.fillStyle = "#131516";
      output.fillRect(0, 0, SIZE, SIZE);
      output.fillStyle = "#add8e6";
      output.font = "16px monospace";
      output.textAlign = "center";
      output.textBaseline = "middle";

      setPhase("typing");

      let drawn = 0;
      let start: number | undefined;

      const tick = (now: number) => {
        if (cancelled) return;

        start ??= now;
        const progress = Math.min(1, (now - start) / Math.max(1, animation.typingMs));
        const count = Math.floor(progress * glyphs.length);

        while (drawn < count)
        {
          const { char, x, y } = glyphs[drawn++];
          output.fillText(char, x, y);
        }

        if (drawn < glyphs.length) frame = window.requestAnimationFrame(tick);

        else timer = window.setTimeout(() => {
          if (cancelled) return;

          setPhase("fading");
          timer = window.setTimeout(finish, Math.max(0, animation.fadeMs) + 50);
        }, Math.max(0, animation.holdMs));
      };
      frame = window.requestAnimationFrame(tick);
    } catch { finish(); }
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      media.removeEventListener("change", motionChanged);
    };
  }, [loaded, failed, animation]);

  if (failed) return null;
  return (
    <div className={`portrait portrait-${phase}`}>
      <img className="portrait-photo" ref={image} src={src} alt={`Portrait of ${name}`}
        width={SIZE} height={SIZE} decoding="async" onLoad={() => setLoaded(true)} onError={() => setFailed(true)}
        style={{ transitionDuration: phase === "fading" ? `${Math.max(0, animation.fadeMs)}ms` : "0ms" }} />
      <canvas className="portrait-ascii" ref={canvas} width={SIZE} height={SIZE} aria-hidden="true"
        style={{ transitionDuration: phase === "fading" ? `${Math.max(0, animation.fadeMs)}ms` : "0ms" }} />
    </div>
  );
}

export default Portrait;
