function getuserdetails(id){
    console.log(id);
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve({rollno:"595"})
        },2000);
    })

};

function getusersubject(rollno){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve({subject:"maths"})
        },2000);
    })
}

const fun1=async(id)=>{
    console.log("getting user details");
    const res1=await getuserdetails(id);
    console.log(res1);
    const res2=await getusersubject(res1.rollno);
    console.log(res2);
    console.log("user details fetched");
}
fun1("123");