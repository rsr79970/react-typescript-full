import { Component } from "react";

interface Props {
  name: string;
}

interface State {
  count: number;
}

class Counter extends Component<Props, State> {
  state = { count: 0 };
  
  render() {
    return (
      <div>
        {this.props.name}: {this.state.count}
      </div>
    );
  }
}
export default Counter;