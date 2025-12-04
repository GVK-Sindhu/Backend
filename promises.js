function getuserdetails(id){
    return new Promise((resolve,reject)=>{
        console.log("fun1 called");
        resolve({rollno:'595'});
    })
};
function getusersubject(rollno){
    return new Promise((resolve,reject)=>{
        console.log("fun2 called");
        resolve({subject:"maths"});
    })
};

function getusermarks(usersubject){
    return new Promise((resolve,reject)=>{
        console.log("fun3 called");
        resolve("getting userdetails with subid{usersubject}",usersubject);
    });
};

getuserdetails("123").then((res)=>{
    return getusersubject(res.rollno);
}).then((res)=>{
    return getusermarks(res.subject);
}).then((res)=>{
    console.log(res);
})
.catch((error)=>{
    console.log("error occured",error);
})
