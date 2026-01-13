interface GoodbyeProps {
  familyName: string;
  score?: number;
}

function Goodbye({ familyName, score }: GoodbyeProps) {
  return (
    <div>
      <h1>
        Goodbye, {familyName}! {score ? `Your score is ${score}` : null}
      </h1>
    </div>
  );
}
export default Goodbye;
