const isCurrentUserLogic = (profile: any, sender: any) => {
    if (profile.id === sender._id) return true; // note that profile contains info from session object
    return false;
}
export default isCurrentUserLogic;