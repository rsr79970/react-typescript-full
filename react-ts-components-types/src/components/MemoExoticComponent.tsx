import { memo } from "react";

interface Props {
  value: number;
}

const Display = memo(({ value }: Props) => {
  return <p>{value}</p>;
});
export default Display;