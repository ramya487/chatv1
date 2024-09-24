const isCurrentUserLogic = (profile: any, userId: string) => {
    if (profile.id === userId) return true; // note that profile contains info from session object
    return false;
}
export default isCurrentUserLogic;