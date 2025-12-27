import { useState, type FC, type ReactNode } from "react";

export type CardVariant = "outlined" | "primary";

interface CardProps {
  width?: string;
  height?: string;
  variant: CardVariant;
  onClick: (num: number) => void;
  children?: ReactNode;
}

const Card: FC<CardProps> = ({ width, height, onClick, variant, children }) => {
  const [state] = useState<number>(0);

  return (
    <div
      style={{
        width,
        height,
        border: variant === "outlined" ? "1px solid gray" : "none",
        background: variant === "primary" ? "lightgray" : "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "8px",
        cursor: "pointer",
      }}
      onClick={() => onClick(state)}
    >
      {children}
    </div>
  );
};
export default Card;