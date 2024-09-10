const generateMessage = (response:any) => {
    try{
        const msg = response.data.message;
        if (msg == "") return "Error"
        return msg;
    }catch(error: any){
        return "Error"
    }
}
export default generateMessage;