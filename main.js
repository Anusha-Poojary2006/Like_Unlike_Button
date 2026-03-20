// console.log("Hello World");
// const projectName=document.querySelector('.name');
// console.log(projectName);
// projectName.innerHTML="i am overthinking girl";
// const anothername=document.querySelector('#anothername');
// console.log(anothername);
// const mybtn=document.querySelector('#btn');
// console.log(mybtn);
// mybtn.addEventListener('click',()=>{
//     console.log("I am clicked");
//     alert("I am not clicked")
// });

const likebtn=document.querySelector('.btnl');
const unlikebtn=document.querySelector('.btnu');
const likecount=document.querySelector('.like-count')
let likes=0;
likebtn.addEventListener('click',()=>{
    console.log("like button clicked");
    likes++;
    likecount.innerHTML=`${likes} likes`;
});
unlikebtn.addEventListener('click',()=>{
    console.log("Unlike button clicked");
    if(likes>0){
    likes--;}
    likecount.innerHTML=`${likes} likes`
});


