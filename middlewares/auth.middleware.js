import jwt from "jsonwebtoken";

const isLoggedIn = async (req, res, next) => {
  //

  try {
    const token = req.cookies?.token;

    if(!token){
      console.log("No Token found!");
      return res.status(401).json({
        success: false,
        message: "Token not found",
        status: 401
      })
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decode data =>", decoded)
    
    req.user = decoded;
    next();
  } catch (error) {
    console.log("Error in middleware: ", error);
    return res.status(500).json({
      status: 500,
      message: "Error in login",
      success: false
    })  
  }
  
}

export {
  isLoggedIn,
}