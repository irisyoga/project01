interface GreetingsProps {
  name: string;
}

function Greetings({ name }: GreetingsProps) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
    </div>
  );
}

export default Greetings;
