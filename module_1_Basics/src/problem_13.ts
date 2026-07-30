{
    const Roles = {
        ADMIN: "admin",
        MODERATOR:"moderator",
        USER:"user"
    } as const;

    type RoleType = (typeof Roles)[keyof typeof Roles];
    const getDashboardMessage = (role: RoleType):string=> {
    
        const message = role === "admin"?"Welcome Admin": role === "moderator"?"Welcome Moderator": "Welcome User"
        return message;
    }
    
    const result = getDashboardMessage(Roles.USER);
    console.log(result);
    
}