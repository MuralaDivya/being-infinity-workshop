const express =require("express");
const app=express();
app.use(express.static("frontend"));
app.use(express.json());
const port=process.env.PORT || 3000;
var users=[
    {   id:2,
        name:"John Doe",
        gender:"Male",
        image:"john.png"
    },
    {   id:1,
        name:"Jane Smith",
        gender:"Female",
        image:"jane.png"
    }
    ,{
        id:3,
        name:"Alice Johnson",
        gender:"Female",
        image:"image.png"
    }
];
var nextId= 3;
function findIndex(id){
    for(var i=0;i<users.length;i++)
    {
        if (users[i].id===id){
            return i;
        }
    }
    return -1;
    
}
app.get("/api/users/random", function(req, res) {
    var randomIndex = Math.floor(Math.random() * users.length);
    return res.json(users[randomIndex]);
});
app.delete("/api/users/:id",function(req,res)
{
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index===-1){
        return res.status(404).json({
            "message":"not found"
        });
    }
    users.splice(index, 1);
    return res.status(200).json({
        "message":"successfully deleted"
    });
})
  app.patch("/api/users/:id",function(req,res)
{
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index ===-1){
        return res.status(404).json({
            "message":"user not found"+id
        });

    }
    if(req.body.name){
        users[index].name=req.body.name;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }

   return res.status(200).json({
    "message":"user updated ",
    "updated user":users[index]
})  
})




app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
        var index=findIndex(id);
if(index===-1){
return res.status(404).json({
                "message":"user not found"+id
});
}
return res.json(users[index]);
})
app.post("/api/users",function(req,res){
    if(!req.body.name || !req.body.gender)
    {
        
    
    return res.status(400).json(
        {
            "message":"name and gender are mandatory to create iuser"
        }
    );
}
var newuser={
    "id":nextId++,
    "name":req.body.name,
    "gender":req.body.gender,
    "image":req.body.image,
};
users.push(newuser);
return res.status(201).json(
    {
        "message":"user created successfully",
        "createduser":newuser
    }
);
});


app.listen(port,function(){
    console.log("server is running on:http://localhost:",port)
})
