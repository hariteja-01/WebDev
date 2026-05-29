// firstly we have to import the component, and ./ means current directory
import ListGroup from "./components/ListGroup.tsx";
import Alert from "./components/Alert.tsx";
import Button from "./components/Button.tsx";
import { useState } from "react";
// create the componet for the App also
function App() {
  // we have to use the message from the component and close the tag too
  // you can use <Message /> for self closing
  // we can give expressions also
  // an expression is something that provides a value
  // const list = ["Tokyo", "Berlin", "Denver", "Professor", "London", "Delhi"];
  // const handleSelectItem = (item: string, index: number) =>{
  //   console.log(`${item} is selected whose index is ${index}.`);
  //

  const [alertVisible, setAlertVisible] = useState(false);
  return (
    <div>
      {alertVisible && (
        <Alert onClose={() => setAlertVisible(false)}>The button is clicked. Kindly close to re-use.</Alert>
      )}
      <Button
        color="danger"
        onClick={() => setAlertVisible(true)}
        text="Click Here!"
      />
    </div>
  );
}
// we need to export the App to make it usable
export default App;

// the vite gets auto updated using hmr (hot module replacement) that auto refreshes at every change
