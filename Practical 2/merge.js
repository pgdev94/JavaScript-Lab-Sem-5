function mergeNames() {
    let first = document.getElementById("firstName").value;
    let last = document.getElementById("lastName").value;
    
    document.getElementById("result").innerHTML = "Full Name: " + first+" "+last;
}