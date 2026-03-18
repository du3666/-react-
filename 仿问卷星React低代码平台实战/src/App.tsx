import "./App.css";
// import "./App1.css";
// import List1 from "./List1";
import { List2 } from "./List2";
import { useTitle } from "ahooks";

function App() {
  useTitle("问卷列表页");

  return (
    <>
      {/* <List1 /> */}
      <List2 />
    </>
  );
}

export default App;
