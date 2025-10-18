import  { Component } from 'react';

// 1️⃣ Define Props (empty in this case)
interface CounterProps {}

// 2️⃣ Define State
interface CounterState {
  count: number;
}

// 3️⃣ Correct generic order: Component<Props, State>
class Counter extends Component<CounterProps, CounterState> {
  state: CounterState = {
    count: 0,
  };

  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // 4️⃣ You can safely let TypeScript infer return type (or use JSX.Element)
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
