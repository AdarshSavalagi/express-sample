

const createUser = async (req, res) => {
    console.log("create user called");

    const { username, password } = req.body; 
    console.log(username, password);

    res.status(201).json({
        data: "user created",
    });
};

const getUsers = (req, res) => {
    console.log(req.user.userId);
    res.status(200).json({
        data: "user get",
    });
};

const deleteUser = (req, res) => {
    console.log("delete user called");
    res.status(200).json({
        data: "user deleted",
    });
};

export { createUser, getUsers, deleteUser };