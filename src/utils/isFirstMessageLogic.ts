const isFirstMessage = (current: any, next: any) => {
    if (next == null || current.sender._id != next.sender._id) return true;
    return false;
}

export default isFirstMessage;