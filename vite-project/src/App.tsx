// firstly we have to import the component, and ./ means current directory
import Message from "./Message";
// create the componet for the App also
function App(){
  // we have to use the message from the component and close the tag too
  // you can use <Message /> for self closing
  // we can give expressions also 
  // an expression is something that provides a value
  return <div><Message /></div>;
}
// we need to export the App to make it usable
export default App;

// the vite gets auto updated using hmr (hot module replacement) that auto refreshes at every change
