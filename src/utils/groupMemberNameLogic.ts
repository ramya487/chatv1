const groupMemberNameLogic = (profile: any, member: any) => {
  console.log(profile)
  console.log(member);
  if (profile.id == member._id) return "You"; // note that profile object consists of info from request session
  else return member.name;
}

export default groupMemberNameLogic;