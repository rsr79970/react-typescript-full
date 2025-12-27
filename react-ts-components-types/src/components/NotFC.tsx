import type { JSX } from "react";

interface Props {
  title: string;
}

const NotFC = ({ title }: Props): JSX.Element => {
  return <h1>{title}</h1>;
};
export default NotFC;