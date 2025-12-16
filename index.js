
//GET

// let options ={
//     "method":"GET"
// }

// fetch("http://localhost:3000/Product",options)
// .then(res=> res.json())
// .then(data => console.log(data))


//DELETE

// fetch("http://localhost:3000/Product/2",{
//     "method":"DELETE"
// })
// .then(res =>{
//     if(res.ok){
//         console.log(res.status,res.statusText)
//     }
// })

//POST

// fetch("http://localhost:3000/Product",{
//     "method":"POST",
//     "headers":{
//         "Content-Type":"application/json"
//     },
//     "body":JSON.stringify(
//         {
//             "id":"6",
//             "name":"Amala"
//         }
//     )
// }).then(res => {
//     if(res.ok){
//         console.log(res.status,res.statusText)
//     }
// })

//PUT

//  fetch("http://localhost:3000/Product/6",{
//      "method":"PUT",
//      "headers":{
//          "Content-Type":"application/json"
//      },
//         "body":JSON.stringify(
//          {
//              "name":"Kalyani"
//          }
//      )
//  }).then(res => {
//      if(res.ok){
//          console.log(res.status,res.statusText)
//    }
// })

//PATCH


//  fetch("http://localhost:3000/Product/3",{
//      "method":"PATCH",
//      "headers":{
//          "Content-Type":"application/json"
//      },
//         "body":JSON.stringify(
//          {
//              "name":"Amala"
//          }
//      )
//  }).then(res => {
//      if(res.ok){
//          console.log(res.status,res.statusText)
//    }
// })

//DELETEALL

// fetch("http://localhost:3000/Product")
// .then(res => {
//     return res.json()
// })
// .then(data => {
//     for(i=0;i<data.length;i++){
//         fetch(`http://localhost:3000/Product/${data[i].id}`,{
//             "method":"DELETE"
//         })
//         .then(res => {
//             if(res.ok){
//                 console.log(res.status,res.statusText)
//             }
//         })
//     }
// })

//POSTALL

let data=[
    {
        "id":"1",
        "name":"Ramya"
    },
     {
        "id":"2",
        "name":"Kalyani"
    },
     {
        "id":"3",
        "name":"Adhyasri"
    },
     {
        "id":"4",
        "name":"Moksha"
    },
     {
        "id":"5",
        "name":"Kavish"
    },
]

let URL = "http://localhost:3000/Product"
let options ={
      "method":"POST",
      "headers":{
        "Content-Type":"application/json"
      }
}
for(i=0;i<data.length;i++){
    let obj = data[i]
    options.body=JSON.stringify(obj)
    fetch(URL,options).then(res=> {
        if(res.ok){
            console.log(res.status,res.statusText)
        }
    })
}