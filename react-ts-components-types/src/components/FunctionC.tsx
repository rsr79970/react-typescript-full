import type { FC } from "react";

interface Props {
  title: string;
}

const FunctionC: FC<Props> = ({ title }) => {
  return <h1>{title}</h1>;
};
export default FunctionC;