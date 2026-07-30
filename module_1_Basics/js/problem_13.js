{
    const Roles = {
        ADMIN: "admin",
        MODERATOR: "moderator",
        USER: "user"
    };
    const getDashboardMessage = (role) => {
        const message = role === "admin" ? "Welcome Admin" : role === "moderator" ? "Welcome Moderator" : "Welcome User";
        return message;
    };
    const result = getDashboardMessage(Roles.USER);
    console.log(result);
}
