// const name = "Ajay";
// const age = 23;
//
// function One() {
//   return (
//     <h2>My name is {name} and age is {age}</h2>
//   );
// }
//
// export default One;

// function One({name}) {
//   return<h2> {name} </h2>;
//
// }
//
// export default One;

// function One(props){
// const{name,branch}=props.person;
//
//     return(
//         <div>
//             <h2>{name}</h2>
//             <h2>{branch}</h2>
//
//         </div>
//         );
//     }
// export default One

// function One(props){
// const{name,branch}=props.person;
//
//     return(
//         <div>
//             <h2>{name}</h2>
//             <h2>{branch}</h2>
//
//         </div>
//         );
//     }
//
//
// export default One

// import {useState,useEffect} from 'react'
// const One=()=>{
//     const[data,setData]=useState("bangalore");
//     useEffect(()=>{
//     if(data =="bangalore")
//        setData('Mandya')
//     else
//        setData('chennai')
//        },[])
//     return(
//         <h2>{data}</h2>
//         );
//     }
// export default One;


// function One(props) {
//   const { name, age, address } = props.name1
//
//   return (
//     <div>
//       <h2>{name}</h2>
//       <h2>{age}</h2>
//       <h2>{address}</h2>
//     </div>
//   )
// }
//
// export default One
//



// import { useState } from "react";
// const One = () => {
//   const [num, setNum] = useState(0);
//   const increment = () => {
//     setNum(num + 1);
//   };
// const Decrement = () => {
//     setNum(num - 1);
//   };
// const Reset=()=>{
//      setNum(0);
//      };
//  const cancel=()=>{
//      setNum(0);
//      }
//   return (
//     <div>
//       <h3>{num}</h3>
//       <button onClick={increment}>+</button>
//       <button onClick={Decrement}>-</button>
//       <button onClick={Reset}>Reset</button>
//       <button onClick={cancel}>cancel</button>
//     </div>
//   );
// };
// export default One;

  import { useState } from "react";

  const One = () => {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("name");

  const getname = (e) => {
    setName(e.target.value);
  };

  const getage = (e) => {
    setAge(e.target.value);
  };

  const getaddress = (e) => {
    setAddress(e.target.value);
  };
  return (
    <div>
      <h2>Name: {name}</h2>
      <h2>Age: {age}</h2>
      <h2>Address: {address}</h2>

      <div>
        <input type="text" placeholder="Enter the name" onChange={getname} />
        <input type="text" placeholder="Enter the age" onChange={getage} />
        <input type="text" placeholder="Enter the address" onChange={getaddress} />
      </div>
    </div>
  );
 };
 export default One;
