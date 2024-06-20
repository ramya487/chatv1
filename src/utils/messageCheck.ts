const generateMessage = (response:any) => {
    try{
        const msg = response.data.message;
        return msg;
    }catch(error: any){
        return "Error"
    }
}
export default generateMessage;