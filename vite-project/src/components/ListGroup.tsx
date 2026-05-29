// import { Fragment } from "react"  , can be used also Fragment is a built in component and {} is used for named components
// import { MouseEvent } from "react";
import { useState } from "react";
interface Props {
  list: string[];
  heading: string;
  onSelectItem: (item: string, index: number) => void;
}
// const we cant reinitalize
// let we can do it
function ListGroup({ list, heading , onSelectItem}: Props) {
  //list = [];
  // const handlingClick = (event) => {
  //   console.log(event);
  // };
  const [Index, SetIndex] = useState(-1);
  // the useState is a hook and that returns a variable and a function
  // useState keeps the same value throughout all the re-renders
  return (
    <>
      <h1>{heading}</h1>
      {list.length === 0 && <h2>DATA NOT AVAILABLE!</h2>}
      <ul className="list-group">
        {list.map((item, i) => (
          <li
            className={
              Index === i ? "list-group-item active" : "list-group-item"
            }
            key={item}
            onClick={() => {
              SetIndex(i);
              onSelectItem(item, i);
             // console.log(`clicked index is ${i}`);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
// the code i got frm "https://getbootstrap.com/docs/5.3/components/list-group/"
// i just pasted the full code and i used ctrl+d multiple times to select them all and then
// i have used the ctrl+shift+p and then format document and it
// auto wraps in () for perfect formatting.

// by default it is class and it has to changed to className in react component.

// but, now the question comes that what if i want to use heading tag along with the list or others, i will use
// 1. fragments - import {Fragment} from "react"
// 2. use <div> </div> tags to wrap the elements
// 3. use <> </> empty tags to tell the react to use fragments automatically

// now , all those lists are static and i want to make it dynamically working
// i will use the concept of array in JavaScript and then i use .map method to use it
//{list.map(item => <li>{item}</li>)}, the {} is needed in react. the word 'item' is a variable only not built in
// we used <li key = {item} > because react needs unique keys

/*
    - instead of using the concept of if and checking it to make it consise i can use && operator
    if (list.length === 0) {
    return (
      <>
        <h1>List</h1>
        <h2>DATA NOT AVAILABLE!</h2>
      </>
    );
  }



  i use within the return block itself


  {list.length === 0 && <h2>DATA NOT AVAILABLE!</h2>}

  this will make sure that i use the boolean method to get the ans
 */

// we can properties as PROP in react
// now onClick{() => } this is a JavaScript method to handle click events

/*
 * now i want to highlight the list based on the event of click
 * for that i have to give the eventHandling and also i have to give the access to a variable of index so that based
 *  on the idex it will change the color.
 */

/**
 * now i have to use dynamically changing parameters i can use interfaces of typescript, so that statically
 * i dont to declare name = "City" instead i can use {name}
 * we can use varialbe = (item: string) => void to select string and show some output dynamically...!
 */
export default ListGroup;
