import mongoose from "mongoose";

const BookSchema = new mongoose.Schema({
    title : {
        type : String,
        required :[true, "Please Enter Book Title"]
    },
    author : {
        type: String,
        required: [true, "Please enter Author name"],
    },
    description : {
        type : String,
    }
})


export default mongoose.model('Book' , BookSchema)
// export default mongoose.models.Book || mongoose.model('Book' , BookSchema)


