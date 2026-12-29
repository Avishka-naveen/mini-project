import mongoose from "mongoose";

const workerSchema = new mongoose.Schema(
    {
        customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true, unique: true, },

        profile: { type: String, default: "", trim: true, },
        address: { type: String, required: true, trim: true, },
        description: { type: String, default: "", trim: true, },
        nic: { type: String, default: "", trim: true, },
        // isActive: {type: Boolean,default: true,},
        // workerCode: {type: String,unique: true, required: true}
    },
    { timestamps: true }
);

const Worker = mongoose.model("Worker", workerSchema);

export default Worker;