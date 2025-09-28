import jwt from "jsonwebtoken";

const secret = "ocm08ty49juiofjl28xu";

const handleLogin = (req, res) => {
  try {
    const { username, password } = req.body;

    if (username === "username" && password === "password") {
    
      const token = jwt.sign(
        { userId: 2 },
        secret,
        { expiresIn: "3600s" } 
      );

      res.status(200).json({
        token: token,
        tokenExpiry: Date.now() + 60 * 60 * 1000, // 1 hour from now
      });
    } else {
      res.status(404).json({
        data: "user not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      error: error.message || "Internal Server Error",
    });
  }
};

export { handleLogin };
