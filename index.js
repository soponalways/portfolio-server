require('dotenv').config(); 
const express = require('express')
const { MongoClient, ServerApiVersion } = require('mongodb');
const nodemailer = require('nodemailer');
const cors = require('cors')
const app = express()
const port = 3000


// Middleware
app.use(express.json());
app.use(cors({
    origin: ['http://localhost:5173', 'https://sopon-islam.web.app'],
    
})); 

app.get('/', (req, res) => {
    res.send('Hello World!')
}); 



const uri = process.env.MONGODB_URI;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        // await client.connect();

        // collections 
        const db = client.db("MyDb")
        

        // APIs 

        app.post('/sendContact', (req, res) => {
            const emailData = req.body; 
            const { name, email, subject, message } = emailData;
            console.log(emailData)
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: process.env.APP_EMAIL, 
                    pass: process.env.APP_PASSWORD
                }
            });

            const mailOptions = {
                from: process.env.APP_EMAIL,
                to: 'soponislam132s@gmail.com',
                subject: `Hireing Mail -- ${subject}`,
                html: `<div style="font-family: Arial, sans-serif; background-color:#f6f6f6; padding:20px;">
  <div style="background-color:#fff; padding:20px; border-radius:8px;">
    <h2>New Contact Message</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Subject:</strong> ${subject}</p>
    <p><strong>Message:</strong></p>
    <p>${message}</p>
    <hr />
    <p style="font-size: 12px; color: #6d6d6d;">You received this email from your portfolio contact form.</p>
  </div>
</div>`
            };

            transporter.sendMail(mailOptions, function (error, info) {
                if (error) {
                    console.log(error);
                    return res.status(500).send({ success: false, message: "Failed to send message." });
                } else {
                    console.log('Email sent: ' + info.response);
                    return res.status(200).send({ success: true, message: "Message sent successfully!" });
                }
            });
        })
        
        
        // Send a ping to confirm a successful connection
        // await client.db("admin").command({ ping: 1 });
        // console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        await client.close();
    }
}
run().catch(console.dir);


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
