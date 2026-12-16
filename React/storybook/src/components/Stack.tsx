import type { PropsWithChildren } from "react";

type StackProps = PropsWithChildren & {
  orientation?: "horizontal" | "vertical";
  wrap?: boolean;
};

export default function Stack({
  children,
  orientation = "horizontal",
  wrap = false,
}: StackProps) {
  const orientationStyles = {
    horizontal: "flex-row",
    vertical: "flex-col",
  };

  return (
    <div
      className={`flex gap-2 ${orientationStyles[orientation]} ${wrap && "flex-wrap"}`}
    >
      {children}
    </div>
  );
}
