import toast from "react-hot-toast";

const displayToast = (type: boolean, message: string) => {
    if (type) toast.success(message);
    else toast.error(message);
};
export default displayToast;