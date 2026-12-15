import type { PropsWithChildren } from "react";

type StackProps = PropsWithChildren & {
  orientation?: "horizontal" | "vertical";
};

export default function Stack({
  children,
  orientation = "horizontal",
}: StackProps) {
  const orientationStyles = {
    horizontal: "flex-row",
    vertical: "flex-column",
  };

  return (
    <div className={`flex gap-1 ${orientationStyles[orientation]}`}>
      {children}
    </div>
  );
}
