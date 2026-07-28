{
    const getProperty = (obj, key) => {
        return obj[key];
    };
    const user = {
        id: 1,
        name: "John Doe",
        age: 30
    };
    const userId = getProperty(user, "id");
    const userName = getProperty(user, "name");
    const userAge = getProperty(user, "age");
    console.log(`User ID: ${userId}`);
}
