const errormiddleware = (err, req, res, next) => {
try{
let error = { ...err };
error.message = err.message;
console.log(err);
if(err.naame === 'CastError'){
const message = `Resource not found.`;
error = new Error(message);
error.statusCode=404;
}
if(err.code ===11000){
   const message=Object.values(err.errors).map(val=>val.message);
   error=new Error(message);
   error.statusCode=400;
   
}
res.statusCode(error.statusCode ||500).json({sucess : false, error : error.message || "server message "});

}catch(error){
next(error);
}
}

export default errormiddleware;