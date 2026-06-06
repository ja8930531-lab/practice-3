import React, { useState } from "react";

function Forms(props) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleUserName = (e) => {
       setName(e.target.value)
    }

    const handleUserEmail = (e) => {
       setEmail(e.target.value)
    }

    const handleSubmit=(e) => {
        e.preventDefault()

        let newPerson = {
        name: name,
        email: email
    }


    props.addUser(newPerson);
    }

    
    return (
        <>
            <form onSubmit={handleSubmit}>
                <label>Name: </label>
                <input value={name} onChange={handleUserName} type="text" placeholder="Enter your name"/>
                <label>Email: </label>
                <input value={email} onChange={handleUserEmail} type="email" placeholder="Enter your email"/>
                <input type="submit"/>
            </form>
        </>
    )
}

export default Forms;