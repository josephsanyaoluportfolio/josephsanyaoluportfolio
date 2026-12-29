import { useEffect, useState } from "react";

/** Types a phrase, holds it, deletes it and types the next one, with a blinking cursor. */
const Typewriter = ({ phrases }: { phrases: string[] }) => {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    let index = 0;
    let chars = phrases[0].length;
    let mode: "hold" | "deleting" | "typing" = "hold";
    let timer: number;
    const tick = () => {
      if (mode === "hold") {
        mode = "deleting";
      } else if (mode === "deleting") {
        setText(phrases[index].slice(0, --chars));
        if (chars <= 0) {
          index = (index + 1) % phrases.length;
          mode = "typing";
          timer = window.setTimeout(tick, 350);
          return;
        }
      } else {
        setText(phrases[index].slice(0, ++chars));
        if (chars >= phrases[index].length) {
          mode = "hold";
          timer = window.setTimeout(tick, 2200);
          return;
        }
      }
      timer = window.setTimeout(tick, mode === "deleting" ? 22 : 45);
    };
    timer = window.setTimeout(tick, 2200);
    return () => window.clearTimeout(timer);
  }, [phrases]);

  return (
    <>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true">
        {text}
        <span className="type-caret" />
      </span>
    </>
  );
};

export default Typewriter;
