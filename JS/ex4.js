//Declare studentList Array
const studentList = [
{
firstName: "Allan",
lastName: "Able",
scores: [95, 85, 92, 98]
},
{
firstName: "Amy",
lastName: "Alexander",
scores: [80, 88, 100]
},
{
firstName: "Betty",
lastName: "Barns",
scores: [70, 80, 90, 100]
},
{
firstName: "Bob",
lastName: "Bones",
scores: [75, 85, 95, 85]
},
{
firstName: "Cindy",
lastName: "Chase",
scores: [95, 90, 92, 98]
},
{
firstName: "Charles",
lastName: "Chips",
scores: [88, 99, 90]
},
];

//Your tasks:
//a. Extra credit points
//For all students, update each score in the scores array by 5 points.
//Note: Update the existing array, don’t create a new one.
studentList.forEach(student => {
    student.scores = student.scores.map(score => {
        let newScore = score + 5;
        return newScore > 100 ? 100 : newScore;
    });
});

//b. Missing exam score
//For all students, calculate the average exam score and add that score to the scores array.
//Note: Update the existing array, don’t create a new one.
studentList.forEach(student => {
    let total = student.scores.reduce((acc, score) => acc + score, 0);
    let average = total / student.scores.length;
    student.scores.push(average);
}); 

//c. Display results
//Display results per the format shown below.
studentList.forEach(student => {
    console.log(`Student: ${student.firstName} ${student.lastName}`);
    console.log(`Updated scores are: ${student.scores.join(", ")}`);
   // console.log(`Average: ${student.scores[student.scores.length - 1]}`);
   // console.log("-------------------------");
});
//Output
console.log(studentList);