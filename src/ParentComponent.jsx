import ChildComponent from "./ChildComponent";
function ParentComponent() {
  const name = "Alice";
  const age = 22;

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Parent Component</h2>
      <ChildComponent name={name} age={age} />
    </div>
  );
}

export default ParentComponent; 
