import User from "../models/users.model.js"
import crypto from "crypto"
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please fill out all the fields",
        });
    }

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        const hasPassword = "";

        const user = await User.create({
            name,
            email,
            password: hasPassword
        });

        const token = crypto.randomBytes(32).toString("hex");

        user.verificationToken = token;
        await user.save();

        const transporter = nodemailer.createTransport({
            host: process.env.MAILTRAP_HOST,
            port: 587,
            secure: false,
            auth: {
                user: process.env.MAILTRAP_USER,
                pass: process.env.MAILTRAP_PASS,
            },
        });

        const verifyUrl = `${process.env.BASE_URL}:${process.env.PORT}/api/v1/users/verify-token?token=${token}`;

        await transporter.sendMail({
            from: '"Backend App" <masum.works.alam@gmail.com>',
            to: user.email,
            subject: "Verify your email",
            html: `
                <p>Hello ${user.name},</p>
                <p>Please click the link below to verify your email:</p>
                <a href="${verifyUrl}">Verify Email</a>
            `,
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully. Please verify your email.",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "User not registered",
        });
    }
};

const verifyToken = async (req, res) => {
    try {
        const { token } = req.query;

        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Verification token is required",
            });
        }

        const user = await User.findOne({ verificationToken: token });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Invalid or expired verification token",
            });
        }

        if (user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "User is already verified",
            });
        }

        user.isVerified = true;
        user.verificationToken = null;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "User verified successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Verification failed",
            error: error.message,
        });
    }
};

const loginUser = async (req, res) => {
    //steps

    // Get Data (Email & Password)
    // Validation 
    // Check id arealdy exists
    // match password 
    // login to user (session or cookies)

    const {email, password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            status: 400,
            message: "Email or Password is empty!",
            success: false
        })
    }
    try {
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({
                status: 404,
                message: "User not found",
                success: false
            })
        }

        if (!user.isVerified) {
            return res.status(400).json({
                status: 400,
                message: "Please verify your email first",
                success: false
            });
        }

        const isMatched =  bcrypt.compare(password, user.password);
        if(!isMatched){
            return res.status(400).json({
                status: 400,
                message: "Password did not matche",
                success: false
            })
        }
        //  generate token
        const token = jwt.sign({
            id: user._id,
            name: user.name,
            role: user.role
        }, 
        process.env.JWT_SECRET, 
        {
            expiresIn: "24h", 
        })

        //cookies
        // Single Sign On - SSO
        const cookieOption = {
            httpOnly: true,
            secure: true,
            maxAge: 24 * 60 * 60 * 1000
        }
        res.cookie("token", token, cookieOption)

        return res.status(200).json({
            status: 200,
            message: "Logged in",
            token,
            user: {
                id: user._id,
                name: user.name,
                role: user.role
            }
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            message: "Could not login",
            success: false
        })       
    }
};

const getCurrentUser = async (req, res) => {
    try {
        const user = User.findById(req.user.id);
        if(!user){
            return res.status(404).json({
                success: false,
                message: "user not found",
                status: 404
            })
        }
        return res.status(200).json({
            success: true,
            message: "Current user fetched!",
            user: req.user
        }) 
    } catch (error) {
        console.log("Error in current user:", error);
        return res.status(500).json({            
            success: true,
            message: "Current user fetched!"
        }) 
    }
    
    
}

const logout = async (req, res) => {
    try {
        res.cookie("token", "", {})
        return res.status(200).json({
            success: true,
            message: "Logout Successful"
        })
    } catch (error) {
        return res.status(500).json({            
            success: true,
            message: "Unable to logout!"
        }) 
    }
}

const forgotPassword = async (req, res) => {
    // Steps

    // Get data (email)
    // data validation
    // check if user exists
    // create jwt token
    // send to mail the email    
    // send a success response
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Email is required",
    });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(200).json({
        success: true,
        message: "If the email exists, a reset link has been sent",
      });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    

    user.passwordResetToken = resetToken;
    user.passwordResetExpiry = Date.now() + 30 * 60 * 1000;
    await user.save();

    const link = `${process.env.FRONTEND_URL}/forget-password/${resetToken}`;

    const transporter = nodemailer.createTransport({
      host: process.env.MAILTRAP_HOST,
      port: 587,
      secure: false,
      auth: {
        user: process.env.MAILTRAP_USER,
        pass: process.env.MAILTRAP_PASS,
      },
    });

    await transporter.sendMail({
      from: '"Backend App" <masum.works.alam@gmail.com>',
      to: user.email,
      subject: "Reset Your Password",
      html: `
        <p>You requested a password reset.</p>
        <p>This link will expire in 30 minutes.</p>
        <a href="${link}">Reset Password</a>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "If the email exists, a reset link has been sent",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error,
    });
  }
};

const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  if (!token || !password) {
    return res.status(400).json({
      success: false,
      message: "Token and password are required",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.RESET_SECRET);

    const user = await User.findOne({
      _id: decoded.id,
      passwordResetToken: token,
      passwordResetExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired token",
      });
    }

    user.password = password; 
    user.passwordResetToken = undefined;
    user.passwordResetExpiry = undefined;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid token",
    });
  }
};

export {
    registerUser,
    verifyToken,
    loginUser,
    logout,
    getCurrentUser,
    forgotPassword,
    resetPassword
};
