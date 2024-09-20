const isCurrentUserLogic = (profile: any, userId: string) => {
    if (profile._id === userId) return true;
    return false;
}
export default isCurrentUserLogic;