import React, {useState, useEffect} from 'react';
import Table from "./Table";
import Form from "./Form";


function MyApp() {
    const [characters, setCharacters] = useState([])
    
    function updateList(person) { 
        postUser(person)
          .then(
            response => {
                console.log(response.status);
                if (response.status !== 201) {
                    throw new Error("Not a 201 status code")
                    
                }
                return response.json();
            })
            .then (
                response => {
                    console.log(response);
                    setCharacters([...characters, response])}
            )
          .catch((error) => {
            console.log(error);
          })
    }
    function fetchUsers() {
        const promise = fetch("http://localhost:8000/users");
        return promise;
    }
    function deleteUser(user) {
        const id = user["_id"]
        const promise = fetch(`http://localhost:8000/users/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user)
        });
        return promise;
    }
    function removeOneCharacter(index) {
        const user = characters[index]
        deleteUser(user)
            .then((response) => {
                console.log(response.status)
                if (response.status !== 204){
                    throw new Error("Not a 204 code");
                }
            })
            .catch((error) => {console.log(error);})
        const updated = characters.filter((character, i) => {
          return i !== index;
        });
        setCharacters(updated);
    }
    function postUser(person) {
        const promise = fetch("Http://localhost:8000/users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(person),
        });
    
        return promise;
    }


    useEffect(() => {
        fetchUsers()
            .then((res) => res.json())
            .then((json) => setCharacters(json["users_list"]))
            .catch((error) => { console.log(error); });
    }, [] );
        
    return (
        <div className="container">
            <Table 
                characterData={characters} 
                removeCharacter={removeOneCharacter}
            />
            <Form handleSubmit={updateList}/>
        </div>
    );
}
export default MyApp;