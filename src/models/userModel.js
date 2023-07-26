import { Schema, model, models } from 'mongoose'

const userSchema = new Schema({
   fullName: {
    type: String,
    required: true
   }, 
   email: {
    type: String,
    required: true,
    unique: true
   }, 
   phone: {
    type: String,
    required: true,
   }, 
   fax: {
    type: Number,
    required: true,
   }, 
   password: String,
   companyName: {
    type: String,
    required: true,
   },
   abn: {
    type: Number,
    required: true,
   },  
   role: {
    type: String,
    default: 'user'
   }
}, {timestamps: true}) 

const User = models.user || model("user", userSchema)

export default User