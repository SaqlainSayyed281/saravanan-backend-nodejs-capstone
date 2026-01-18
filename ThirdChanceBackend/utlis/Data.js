const info = (data ={})=>{
    const{
        firstName = "",
        lastName = "",
        email = "",
        password = ""
    } = data

    return{
        firstName,
        lastName,
        email,
        password
    }
}

module.exports = info

// helper function 
