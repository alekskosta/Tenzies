export default function Die(props) {
  const styles = {
    backgroundColor: props.isHeld ? "#59E391" : "white",
  };

  return (
    <div onClick={props.hold} className="dice" style={styles}>
      <h1 className="dice-num">{props.value}</h1>
    </div>
  );
}
