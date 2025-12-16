const getStudentDetails=(req,res)=>{
    const mydata={
        name:"John Doe",
        age:21
    };
    res.send(mydata);
}

const addStudentDetails=(req,res)=>{
    const data=req.body;
    console.log(data);//if not used middleware to parse json, data will be undefined
    //logic to add student data
    res.send("student data added");
}

export {getStudentDetails,addStudentDetails};