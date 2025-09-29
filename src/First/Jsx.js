export default function Jsx(){
    //const data=<h1>Hello World</h1>
    //console.log(data);
    //return data;

    //const data=true;
    //const result=<h1>{ data ? "True":"False"}</h1>
    //return result;

    const data="red";
    const result=<h1 style={{color:data}}>Hello World</h1>
    return result;
}