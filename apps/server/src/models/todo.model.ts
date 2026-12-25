import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    title : {
        type: String, 
        required: true, 
        trim: true,
        maxLength: 200 
    }, 
    done : { 
        type: Boolean, 
        default: false
    }
} ,{timestamps : true} )

todoSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret: Record<string, unknown>) => {
    delete ret._id;
  },
});


const Todo = mongoose.model("Todo",todoSchema)


export default Todo