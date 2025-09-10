const song = require('./songModel');

exports.get=async function(req,res){
    try{
const Song= await song.find();
res.status(201).json(Song);
    }catch(error){
res.status(500).send("ERROR");
    }
}
exports.getById=async function(req,res){
    try{
        const id  = req.params.id
        const idSong = await song.findById(id);
        res.status(201).json(idSong);
    }catch(error){
res.status(500).send("ERROR");

    }
}
exports.create=async function(req,res){
    try{
const{title,artist,album,year,gender,rating}=req.body
const newSong = new song({
title,
artist,
album,
year,
gender,
rating
})
const songSaved =await newSong.save();
res.status(201).json(songSaved);
    }catch(error){
res.status(500).send("ERROR");
    }
}
exports.delete=async function(req,res){
    try{
const id = req.params.id
const cancel = await song.findByIdAndDelete(id);
res.status(201).json(cancel);
    }catch(error){
res.status(500).send("ERROR");
    }
}
exports.update=async function(req,res){
    try{
const id = req.params.id
const{title,artist,album,year,gender,rating}=req.body;
const up = await song.findByIdAndUpdate(id,{title,artist,album,year,gender,rating},{new:true});
res.status(201).json(up)
    }catch(error){
res.status(500).send("ERROR");
    }
}
exports.getGender = async function(req, res) {
    try {
      const { gender } = req.params; // Récupère "popmusic" dans l'URL
      const songs = await song.find({ gender }); // Filtre sur le champ "gender"
      res.status(200).json(songs);
    } catch (error) {
      res.status(500).send("ERROR");
    }
  };
