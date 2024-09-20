const isFirstMessage = (current: any, next: any) => {
    if (next == null || current.sender != next.sender) return true;
    return false;
}

export default isFirstMessage;