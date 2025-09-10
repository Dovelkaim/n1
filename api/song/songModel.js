const mongoose =require('mongoose');

const songSchema = new mongoose.Schema({
    title:{
type:String,
required:true,
trim:true
    },artist:{
        type:String,
        required:true,
        trim:true

    },album:{
type:String,
required:true
    },year:{
type:Number,
required:true
    },gender:{
        type:String,
        required:true
    },rating:{
        type:Number,
        required:true
    }
})
const Song = mongoose.model('Song',songSchema);
module.exports=Song;