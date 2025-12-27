import type { JSX, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export const Container = ({ children }: Props): JSX.Element => {
  return <div className="container">{children}</div>;
};
export const Example = (): JSX.Element => <div>Hello</div>; // возвращаемый элемент
export const Box = ({ children }: { children: ReactNode }) => <div>{children}</div>;
