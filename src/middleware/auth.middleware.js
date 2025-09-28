import jwt from 'jsonwebtoken'
const secret = "ocm08ty49juiofjl28xu";
const validate = (token)=>{
    const data = jwt.verify(token, secret)
    if(data){
        return data
    }else{
        return null
    }
}

const authMiddleware = (req, res, next)=>{
    try{
        const authHeader = req.headers.authorization;
        const data = validate(authHeader.slice(7));
        req.user = data
        if(!data){
            throw new Error("Invalid token");
        }
        next()
    }catch(error){
        res.status(401).json({
            "error":"invalid token"
        })
    }
}

export {authMiddleware}