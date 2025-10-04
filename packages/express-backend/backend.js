import express from "express";
import cors from "cors";

const app = express();
const port = 8000;

const users = {
    users_list: [
      {
        id: "xyz789",
        name: "Charlie",
        job: "Janitor"
      },
      {
        id: "abc123",
        name: "Mac",
        job: "Bouncer"
      },
      {
        id: "ppp222",
        name: "Mac",
        job: "Professor"
      },
      {
        id: "yat999",
        name: "Dee",
        job: "Aspring actress"
      },
      {
        id: "zap555",
        name: "Dennis",
        job: "Bartender"
      }
    ]
};

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const findUserByName = (name) => {
    return users["users_list"].filter(
      (user) => user["name"] === name
    );
};

const findUserByJob = (users, job) => {
    return users.filter((user) => user["job"] === job);
}
  
app.get("/users", (req, res) => {
    const name = req.query.name;
    const job = req.query.job;
    if (name != undefined) {
      let result = findUserByName(name);
      if (job != undefined) {
        let filteredResult = findUserByJob(result, job);
        result = { users_list: filteredResult}
        res.send(result)
      }
      else {
        result = { users_list: result };
        res.send(result);
      }
    } else {
      res.send(users);
    }
});

const findUserById = (id) =>
  users["users_list"].find((user) => user["id"] === id);

app.get("/users/:id", (req, res) => {
  const id = req.params["id"]; //or req.params.id
  let result = findUserById(id);
  if (result === undefined) {
    res.status(404).send("Resource not found.");
  } else {
    res.send(result);
  }
});

const addUser = (user) => {
    user["id"] = Math.random().toString();
    users["users_list"].push(user);
    console.log(users["users_list"])
    return user;
};
  
app.post("/users", (req, res) => {
    const userToAdd = req.body;
    const user = addUser(userToAdd);
    res.status(201).send(user);
});

const getUserIndex = (user) => 
    users["users_list"].indexOf((user) => user["id"] === id);


app.delete("/users/:id", (req, res) => {
    const id = req.params["id"]; //or req.params.id
    let index = getUserIndex(id);
    if (index === undefined) {
        res.status(404).send("Resource not found.");
    } else {
        users['users_list'].splice(index,1)
        console.log(users['users_list'])
        res.status(204).send("Succesfully deleted user");
    }
});



app.listen(port, () => {
  console.log(
    `Example app listening at http://localhost:${port}`
  );
});