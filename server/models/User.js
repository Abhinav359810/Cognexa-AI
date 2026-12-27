import mongoose from "mongoose";
import bcrypt from 'bcryptjs'

export const DAILY_LIMIT = 20

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    credits: {type: Number, default: DAILY_LIMIT},
    quotaDay: Date,
})

// Use UTC midnight as the identifier for each daily balance.
userSchema.methods.refreshQuota = async function () {
    const today = new Date()
    today.setUTCHours(0, 0, 0, 0)
    if (this.quotaDay?.getTime() === today.getTime()) return this

    // Only the first request of the day can reset the balance. Null also matches legacy users.
    await User.updateOne(
        {_id: this._id, $or: [{quotaDay: null}, {quotaDay: {$lt: today}}]},
        {$set: {credits: DAILY_LIMIT, quotaDay: today}}
    )
    return User.findById(this._id)
}

// Hash password before saving
userSchema.pre('save', async function (next) {
    if(!this.isModified('password')){
        return next()
    }
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
    next();
})

const User = mongoose.model('User', userSchema);

export default User;