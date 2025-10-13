import express from "express";
import cors from "cors";
import userServices from "express-backend/models/user-services.js";

const app = express();
const port = 8000;


app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

  
app.get("/users", (req, res) => {
    const name = req.query["name"];
    const job = req.query["job"];
    userServices.getUsers(name,job).then(
        (result) => {
            console.log(result);
            res.status(200).send({users_list: result});}
    ).catch(
        (error)=>{
            console.log(error);
            res.status(404).send("Users  not found");
        })
});

app.get("/users/:id", (req, res) => {
  const id = req.params["id"]; //or req.params.id
  userServices.findUserById(id).then((result) => res.status(200).send(result))
  .catch((error) => {
    console.log(error);
    res.status(404).send("Resource not found.");
  })

});

  
app.post("/users", (req, res) => {
    const userToAdd = req.body;
    userServices.addUser(userToAdd).then(
        (result) => res.status(201).send(result)
    ).catch((error)=>{
        console.log(error);
        res.status(500).end();
    })
});



app.delete("/users/:id", (req, res) => {
    const id = req.params["id"]; //or req.params.id
    userServices.deleteUserById(id).then(
        (result)=>{
            console.log({"deleted document": result});
            res.status(204).send("Succesfully deleted user");
        }
    ).catch((error) => {
        console.log(error);
        res.status(404).send("Resource not found.");
    })
});



app.listen(port, () => {
  console.log(
    `Example app listening at http://localhost:${port}`
  );
});