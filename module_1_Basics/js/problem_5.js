{
    const formatId = (id) => {
        if (typeof id === "string") {
            return `ID: ${id}`;
        }
        else {
            return `ID: ${id}`;
        }
    };
    const a = formatId("hello");
    console.log(a); // Output: ID: 123
}
