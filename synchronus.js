// function sum() {
//     console.log("2");
// }
// function example(){
//     console.log("1");
//     sum();
//     console.log("3");
// }
// example();

// function sum(){
//     setTimeout(() => {
//         console.log("2");
//     }, 2000);
// }
// function example(){
//     console.log("1");
//     sum();
//     console.log("3");
// }
// example();

//promise
// const promise =new Promise ((resolve, reject) =>
// {
//     setTimeout(()=>{
//         resolve("found data");
//     }, 2000);

// });
// promise.then((result)=> {
//     console.log(result);
// });

const promise =new Promise ((resolve, reject) =>
{
    setTimeout(()=>{
        reject("the data not found something went wrong");
    }, 2000);

});
promise.then((result)=> {
    console.log(result);
})
.catch((error)=>{
    console.log(error);
});