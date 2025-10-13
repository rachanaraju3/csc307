import mongoose from "mongoose";
import userModel from "express-backend/models/user.js";

mongoose.set("debug", true);

mongoose.connect('mongodb+srv://rachanaraju03_db_user:2fkoqiY6GAjnQEqk@cluster0.orahk6i.mongodb.net/csc307?retryWrites=true&w=majority&appName=Cluster0',{}).catch((error)=>console.log(error));

function getUsers(name, job) {
    let promise;
    console.log(name);
    if (name === undefined && job === undefined) {
      promise = userModel.find();
    } else if (name && !job) {
      console.log("Here finding by name");
      promise = findUserByName(name);
    } else if (job && !name) {
      promise = findUserByJob(job);
    }
    return promise;
  }
  
  function findUserById(id) {
    return userModel.findById(id);
  }
  
  function addUser(user) {
    const userToAdd = new userModel(user);
    const promise = userToAdd.save();
    return promise;
  }
  
  function findUserByName(name) {
    return userModel.find({ name: name });
  }
  
  function findUserByJob(job) {
    return userModel.find({ job: job });
  }

  function deleteUserById(id) {
    return userModel.findByIdAndDelete(id);
  }
  
  export default {
    addUser,
    getUsers,
    findUserById,
    findUserByName,
    findUserByJob,
    deleteUserById
  };