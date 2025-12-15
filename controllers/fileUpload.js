const File = require("../models/File");

const cloudinary = require("cloudinary").v2;

// localUpload -> handler function
exports.localFileUpload = async (req, res) => {
    try {
        //fetch file
        const file = req.files.file;
        console.log("FILE AGYI JEE", file);

        let path = __dirname + "/files/" + Date.now() + `.${file.name.split('.')[1]}`;
        console.log("PATH->", path)

        file.mv(path, (err) => {
            console.log(err);
        });

        res.json({
            sucess: true,
            message: 'Local File Uploaded Successfully',
        });

    }
    catch (error) {
        console.log("Not able to upload the file on server")
        console.log(error);
    }
}


function isFileTypeSupported(type, supportedTypes) {
    return supportedTypes.includes(type);
}

async function uploadFileToCloudinary(file, folder,quality) {
    const options = { folder };
    console.log("temp file path", file.tempFilePath);

    if(quality){
        options.quality = quality;
    }

    options.resource_type = "auto";
    return await cloudinary.uploader.upload(file.tempFilePath, options);
}

// image upload ka handler
exports.imageUpload = async (req, res) => {
    try {
        // data fetch
        const { name, tags, email } = req.body;
        console.log(email, name, tags);

        const file = req.files.imageFile;
        console.log(file);

        // validation
        const supportedTypes = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.')[1].toLowerCase();
        console.log("File Types:", fileType);

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: 'File format not supported'
            })
        }

        // file format supported hai
        console.log("uploading to ayush")
        const response = await uploadFileToCloudinary(file, "Ayush");
        console.log(response);

        // db me entry save krni hai
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl:response.secure_url,
        });

        res.json({
            success: true,
            imageUrl:response.secure_url,
            message: "image successfully uploaded",
        });


    }
    catch (error) {
        console.error(error);
        res.status(400).json({
            sucess: false,
            message: 'Something went wrong',
        });
    }
}

// video upload ka handler

exports.videoUpload = async(req,res)=>{
    try{
        // data fetch
        const { name, tags, email } = req.body;
        console.log(email, name, tags);

        const file = req.files.videoFile;

        // validation
        const supportedTypes = ["mp4", "mov"];
        const fileType = file.name.split('.')[1].toLowerCase();
        console.log("File Types:", fileType);

        // TODO : add a upper limit of 5MB for video
        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: 'File format not supported'
            })
        }
        // file format supported hai
        console.log("uploading to ayush")
        const response = await uploadFileToCloudinary(file, "Ayush");
        console.log(response);
        // db me entry save krni hai
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl:response.secure_url,
        });
        res.json({
            success: true,
            imageUrl:response.secure_url,
            message: "video successfully uploaded",
        });
    }
    catch(error){
        console.error(error);
        res.status(400).json({
            success:false,
            message:'Something went wrong',
        })
    }
}

// imageSizeReducer
exports.imageSizeReducer= async(req,res)=>{
    try{
        // data fetch
        const { name, tags, email } = req.body;
        console.log(email, name, tags);

        const file = req.files.imageFile;
        console.log(file);

        // validation
        const supportedTypes = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.')[1].toLowerCase();
        console.log("File Types:", fileType);


        // TODO : add a upper limit of 5MB for video
        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: 'File format not supported'
            })
        }

        // file format supported hai
        console.log("uploading to ayush")
        const response = await uploadFileToCloudinary(file, "Ayush",30);
        console.log(response);

        // db me entry save krni hai
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl:response.secure_url,
        });

        res.json({
            success: true,
            imageUrl:response.secure_url,
            message: "image successfully uploaded",
        });


    }
    catch (error) {
        console.error(error);
        res.status(400).json({
            sucess: false,
            message: 'Something went wrong',
        });
    }
}

// video upload ka handler

exports.videoUpload = async(req,res)=>{
    try{
        // data fetch
        const { name, tags, email } = req.body;
        console.log(email, name, tags);

        const file = req.files.videoFile;

        // validation
        const supportedTypes = ["mp4", "mov"];
        const fileType = file.name.split('.')[1].toLowerCase();
        console.log("File Types:", fileType);

        // TODO : add a upper limit of 5MB for video
        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: 'File format not supported'
            })
        }
        // file format supported hai
        console.log("uploading to ayush")
        const response = await uploadFileToCloudinary(file, "Ayush");
        console.log(response);
        // db me entry save krni hai
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl:response.secure_url,
        });
        
    }
    catch(error){
        console.error(error);
        res.status(400).json({
            success:false,
            message:'Something went wrong',
        })
    }
}