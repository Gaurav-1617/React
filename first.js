// //creating element 

// // const header2= document.createElement('h2');
// // header2.innerHTML="How are you guys??";
// // header2.style.backgroundColor="red";
// // header2.style.fontSize="25px";
// // header2.style.color="white";
 
// // const header1= document.createElement('h1');
// // header1.innerHTML="Hello Coder Army";
// // header1.style.backgroundColor="green";
// // header1.style.fontSize="30px";
// // header1.style.color="white";
 


// //instead of writing these lines of code we have to create a object for react

// const React={
//     createElement:function (tag,styles,children){
//         const element=document.createElement(tag);
//          element.innerHTML=children;
//          for(let key in styles)
//          {
//             element.style[key]=styles[key];
//          }
//          return element;
//     } 
// }

// const header1=React.createElement('h1',{backgroundColor:"blue",fontsize:"30px",color:"white"},"Hello coder army");
// const header2=React.createElement('h2',{fontsize:"25px",backgroundColor:"orange",color:"black"},"How are you Guys?");

// const root=document.getElementById('root');
// // root.append(header1)
// // root.append(header2)
// // root.append(header2)

// const ReactDom=
// {
//     render: function(element,root){
//         root.append(element);
//     }
// }

// ReactDom.render(header1,root);
// ReactDom.render(header2,root);

//NOW WE ARE USING REACT AND REACT DOM INBUILT FATURES 

const element=React.createElement('h1',{id :"first", className:"gaurav" ,style:{backgroundColor :"blue",fontSize:"30px" ,color:"black",borderRadius:"10px"}},"Hello coder army");

const element2=React.createElement('h2',{id :"second",style:{backgroundColor :"red",fontSize:"30px" ,color:"black",borderRadius:"10px"}},"This is my React Project");

//to store multiple data in the single element we have to store it div class and then we should render it.
const div=React.createElement('div',{},[element,element2]);
const Reactroot=ReactDOM.createRoot(document.getElementById('root'));
// Reactroot.render(element);

Reactroot.render(div);