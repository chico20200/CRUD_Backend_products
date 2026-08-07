const users = [
    {
        id:1,
        username:"Sebastian Chico",
        email: "andreschico@live.com",
        password: "1234"
    }
]

const getUsers = ()=>{
    return users;
};

const findByEmail = (email)=>{
    return users.find((u)=>email === u.email);
};

const createUser = (username,email,password) =>{
    const newuser = 
    {
        id: users.length + 1,
        username:username,
        email:email,
        password:password
    }
    users.push(newuser);
    return newuser;
};

const login = (email,password)=>{
    
    return users.find((u)=>{
        email === u.email &&
        password === u.password
    })
};

exports.getUsers = getUsers;
exports.findByEmail = findByEmail;
exports.createUser = createUser;
exports.login = login;
