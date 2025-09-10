let mongoose = require('mongoose');
let express = require('express');
let app = express();
app.use(express.json());
const userRouter = require('./api/user/userRouter');
app.use('/api/user',userRouter);
const songRouter = require('./api/song/songRouter');
app.use('/api/song',songRouter);
const uri = "mongodb+srv://david:Aa123456@cluster0.gqvy99x.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const clientOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };
async function run() {
    try {
        await mongoose.connect(uri, clientOptions);
        await mongoose.connection.db.admin().command({ ping: 1 });
        console.log("✅ Connected to MongoDB!");
    } catch (err) {
        console.error("❌ Error connecting to MongoDB:", err);
    }
}

run().catch(console.dir);
app.listen(3000,()=>{
    console.log("server running on port 3000 🚀");
})