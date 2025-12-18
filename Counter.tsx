import React, { Component } from 'react';

/*
Step 1: Define the type of the component state.
The counter state contains a single number value.
*/
interface CounterState {
  count: number;
}

/*
Step 2: Extend Component with <Props, State>.
This component has no props, so we use {}.
*/
class Counter extends Component<{}, CounterState> {

  /*
  Step 3: Initialize state with the correct type.
  */
  state: CounterState = {
    count: 0
  };

  /*
  Step 4: Type-safe increment method.
  setState updates the state correctly.
  */
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  /*
  Step 5: Render method returns JSX.
  */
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
