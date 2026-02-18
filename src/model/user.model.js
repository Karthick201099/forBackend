const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true,
        unique:true
    },
    financialDetails:[
        {
            walletBalance:{
                type:Number,
                default:0
            }
        }
    ],
    accountStatus:[
        {
            isBlocked:{
                type:Boolean,
                default:false
            },
            kycStatus:{
                type:String,
                default:'Pending',
                enum:['Pending','Approved','Rejected']
            }
        }
    ],
    deviceInfo:[
        {
            IpAddress:{
                type:String,
            },
            deviceType:{
                type:String,
            },
            os:{
                type:String,
            }
        }
    ],
    createdAt:{
        type:Date,
        default:Date.now
    },
    updatedAt:{
        type:Date,
        default:Date.now
    }
})

const User = mongoose.model('User', userSchema)

module.exports = User