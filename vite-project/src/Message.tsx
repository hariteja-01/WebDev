// use the PascalCasing
function Message(){
    // this return is in JSX: JavaScript XML
    const name = "Hari Teja"
    if(name)
        return <h1>Hello! {name}</h1>;
    return <h1>Hello World!</h1>
}
// we need to export to use this component in the App.tsx
export default Message;