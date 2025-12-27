import { useState, type FC, type ReactNode } from 'react'

export type CardVariant = "outlined" | "primary"

interface ICard {
  children?: ReactNode;
  width?: string;
  height?: string;
  variant: CardVariant;
  onClick: (num: number) => void;
  className?: string;
}

const Card: FC<ICard> = ({ width, height, variant, onClick, children, className }) => {
  const [state] = useState<number>(0)

  return (
    <div
      className={`${className ?? ""} ${variant}`}
      style={{
        width,
        height,
        border: variant === "outlined" ? "1px solid red" : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        borderRadius: "10px",
        transition: "background 0.3s ease, transform 0.2s ease"
      }}
      onClick={() => onClick(state)}
    >
      {children}
    </div>
  )
}

export default Card
