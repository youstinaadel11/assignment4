/*1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)*/

import express from 'express'
import fs from 'fs'
const filePath = './users.json'
const app=express()

app.use(express.json())



app.post('/user', (req, res) => {
    const newUser = req.body
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            return res.json({ message: 'error reading file' })
        }
        let users = []
        if (data) {
            users = JSON.parse(data)
        }
        const exist = users.find(user => user.email === newUser.email)
        if (exist) {
            return res.json({ message: 'Email already exists' })
        }
        let newId = 1
        if (users.length > 0) {
            newId = users[users.length - 1].id + 1
        }
        newUser.id = newId
        users.push(newUser)
        fs.writeFile(filePath, JSON.stringify(users, null, 2), (err) => {
            if (err) {
                return res.json({ message: 'error writing file' })
            }
            res.json({ message: 'User added successfully', data: newUser })
        })
    })
})




/*2-Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params.  */

app.patch('/user/:id', (req, res) => {
    const { id } = req.params
    const updatedData = req.body
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            return res.json({ message: 'error reading file' })
        }
        let users = JSON.parse(data || '[]')
        const index = users.findIndex(user => user.id == id)
        if (index === -1) {
            return res.json({ message: 'User not found' })
        }
        if (updatedData.email) {
            const emailExists = users.find(
                user => user.email === updatedData.email && user.id != id
            )
            if (emailExists) {
                return res.json({ message: 'Email already exists' })
            }
        }
        users[index] = {
            ...users[index],
            ...updatedData
        }
        fs.writeFile(filePath, JSON.stringify(users, null, 2), (err) => {
            if (err) {
                return res.json({ message: 'error writing file' })
            }
            res.json({
                message: 'User updated successfully',
                data: users[index]
            })
        })
    })
})

/*3-Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params.  */

app.delete('/user/:id', (req, res) => {
    const id = req.params.id || req.body.id
    if (!id) {
        return res.json({ message: 'User ID is required' })
    }
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            return res.json({ message: 'error reading file' })
        }
        let users = JSON.parse(data || '[]')
        const index = users.findIndex(user => user.id == id)
        if (index === -1) {
            return res.json({ message: 'User not found' })
        }
        const deletedUser = users.splice(index, 1)
        fs.writeFile(filePath, JSON.stringify(users, null, 2), (err) => {
            if (err) {
                return res.json({ message: 'error writing file' })
            }
            res.json({
                message: 'User deleted successfully',
                data: deletedUser[0]
            })
        })
    })
})

/*4-Create an API that gets a user by their name. The name will be provided as a query parameter.  */

app.get('/user/getByName', (req, res) => {
    const { name } = req.query
    if (!name) {
        return res.json({ message: 'Name is required' })
    }
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            return res.json({ message: 'error reading file' })
        }
        let users = JSON.parse(data || '[]')
        const matchedUsers = users.filter(user =>
            user.name.toLowerCase() === name.toLowerCase()
        )
        if (matchedUsers.length === 0) {
            return res.json({ message: 'user name not found' })
        }
        res.json({
            message: 'Users found',
            data: matchedUsers
        })
    })
})

/*5-Create an API that gets all users from the JSON file. */
app.get('/user', (req, res) => {
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            return res.json({ message: 'error reading file' })
        }
        let users = JSON.parse(data || '[]')
        res.json({
            message: 'Users fetched successfully',
            data: users
        })
    })
})

/*6-Create an API that filters users by minimum age. */

app.get('/user/filter', (req, res) => {
    const { minage } = req.query
    if (!minage) {
        return res.json({ message: 'Minimum age is required' })
    }
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            return res.json({ message: 'error reading file' })
        }
        let users = JSON.parse(data || '[]')
        const filteredUsers = users.filter(user => user.age >= Number(minage))
        if (filteredUsers.length === 0) {
            return res.json({ message: 'No user found' })
        }
        res.json({
            message: 'Users filtered successfully',
            data: filteredUsers
        })
    })
})

/*7- Create an API that gets User by ID.*/

app.get('/user/:id', (req, res) => {
    const { id } = req.params
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            return res.json({ message: 'error reading file' })
        }
        let users = JSON.parse(data || '[]')
        const user = users.find(user => user.id == id)
        if (!user) {
            return res.json({ message: 'User not found' })
        }
        res.json({
            message: 'User fetched successfully',
            data: user
        })
    })
})

app.listen(3000,()=>{
    console.log('server is running on port 3000');
    
})