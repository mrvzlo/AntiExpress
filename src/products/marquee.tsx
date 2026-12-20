import "./marquee.css";

export function Marquee({ text }: { text: string }) {
  return (
    <div className="marquee">
      <div className="marquee__track">
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </div>
    </div>
  );
}
