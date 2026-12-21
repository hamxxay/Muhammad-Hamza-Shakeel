import type { Ref } from "react";
const labels = {
  office: "Isometric WorkNest office with a route to a booked desk",
  stack: "Glass layers representing code, data and cloud infrastructure",
  devices: "WorkNest booking concept on laptop and phone",
};
export function Scene({
  name,
  ref,
}: {
  name: keyof typeof labels;
  ref?: Ref<HTMLDivElement>;
}) {
  return (
    <div
      role="img"
      aria-label={labels[name]}
      ref={ref}
      data-scene={name}
      className={"scene " + name}
    />
  );
}
