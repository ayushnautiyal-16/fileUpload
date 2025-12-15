const mongoose = require("mongoose");
const transporter = require("../config/nodemailer");

const fileSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    imageUrl: {
        type: String
    },
    tags: {
        type: String,
    },
    email: {
        type: String,
    }
});

// post  middleware
fileSchema.post("save", async function (doc) {
    try {
        console.log("DOC", doc)

        // send mail
        let info = await transporter.sendMail({
            from: `Ayush nautiyal`,
            to: doc.email,
            subject: "New File Uploaded on cloudinary",
            html: `<h2> Hello bacho </h2> <p> File Uploaded  View here: <a href="${doc.imageUrl}">${doc.imageUrl}</a> </p>`,
        });
        console.log("INFO", info);

    }
    catch (error) {
        console.error(error);
    }
})


const File = mongoose.model("File", fileSchema);
module.exports = File;