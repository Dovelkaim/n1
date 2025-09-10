const user = require('./userModel');
const jwt = require("jsonwebtoken");
const bcrypt =require('bcrypt');

exports.get=async function(req,res){
    try{
        const use = await user.find();
        res.status(201).json(use);

    }catch(error){
res.status(500).send("ERROR");
    }
}

exports.getById=async function(req,res){
    try{
        const id = req.params.id
        const use= await user.findById(id);
        res.status(201).json(use);

    }catch(error){

res.status(500).send("ERROR");
    }
}


exports.delete=async function(req,res){
    try{
    const id = req.params.id
    const cancel = await user.findByIdAndDelete(id);
    res.status(201).json(cancel);
    }catch(error){
res.status(500).send("ERROR");
    }
}
exports.update=async function(req,res){
    try{
const id =req.params.id
const{firstName,lastName,email,password,birthday}=req.body;
const up = await user.findByIdAndUpdate(id,{firstName,lastName,email,password,birthday},{new:true});
res.status(201).json(up);
}catch(error){
    res.status(500).send("ERROR");
    }
}

exports.register=async function(req,res){
    try{
const{firstName,lastName,email,password,birthday}=req.body;
if (!firstName || !lastName || !email || !password || !birthday) {
    return res.status(400).send("You have to enter all your details");
  }
  
const secure = await user.findOne({email});

if(secure){
    return res.status(404).send("You are already registered");
}
const hashedPassword = await bcrypt.hash(password, 10);
const newUser = new user({
firstName,
lastName,
email,
password:hashedPassword,
birthday
})
const savedUser = await newUser.save();
res.status(201).json(savedUser);
    }catch(error){
        res.status(500).send("ERROR, your registering failed");
    }
}
exports.login = async function (req, res) {
    try {
      const { email, password } = req.body;
  
      // 1. Vérifier si l'utilisateur existe
      const User = await user.findOne({ email });
      if (!User) {
        return res.status(404).send("❌ You are not registered");
      }
  
      // 2. Vérifier le mot de passe
      const isMatch = await bcrypt.compare(password, User.password);
      if (!isMatch) {
        return res.status(404).json({ error: "❌ Invalid password" });
      }
  
      // 3. Générer le token JWT
      const jwtSecret =
        process.env.JWT_SECRET || "secret-key-change-in-production";
      const token = jwt.sign({ userId: User._id }, jwtSecret, {
expiresIn: "1h",});
 
      // 4. Envoyer le token + infos utilisateur
      return res.status(200).json({
        message: "✅ Connexion réussie",
        token,
        user: {
          id: User._id,
          email: User.email,
          userName: User.firstName + " " + User.lastName,
        },
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "❌ Server error during login" });
    }
  };