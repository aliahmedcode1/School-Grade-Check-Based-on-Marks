var marks = +prompt("Enter your marks");
var attendance = +prompt("Enter your attendance");

if (marks >= 75 && attendance >= 80) {
    console.log('Good Student');
    
}else if (marks >= 75 && attendance < 80) {
    console.log('Need improvement in attendance');
    
}else if (marks < 75 && attendance >= 80) {
    console.log('Need improvement in marks');

}else if (marks < 75 && attendance < 80) {
    console.log('Need improvement in both marks and attendance');
    
}
