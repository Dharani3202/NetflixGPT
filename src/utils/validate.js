export const checkValidData=(email,password)=>
{
const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isPasswordValid=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);
//const isNameValid=/^[a-zA-Z]+([ \-'][a-zA-Z]+)*$/.test(name);
//if(!isNameValid) return "Name is not valid";
if(!isEmailValid) return "Email address is not valid";
if(!isPasswordValid) return "Password is not valid";
}