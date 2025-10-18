//Creation of the interface
interface Greet {
  name: string;
}

//Component
const Greeting: React.FC<Greet> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

//export
export default Greeting;
