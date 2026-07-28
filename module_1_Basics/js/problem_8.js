{
    const getPassedStudents = (students) => {
        return students.filter(student => student.marks >= 40);
    };
    const students = [
        { name: "Alice", marks: 80 },
        { name: "Bob", marks: 35 },
        { name: "Charlie", marks: 50 },
    ];
    const a = getPassedStudents(students);
    console.log(a);
}
