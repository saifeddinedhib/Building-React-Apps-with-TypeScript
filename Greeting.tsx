import React from 'react';

/*
Step 1: Define the type of props using an interface.
This component expects a "name" prop of type string.
*/
interface GreetingProps {
  name: string;
}

/*
Step 2: Use React.FC and pass the props type.
React.FC ensures proper typing for functional components.
*/
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
