let name1=document.getElementById("name");
name1.textContent="Alex Johnson";
console.log(name1.textContent);

let des=document.getElementById("description");
des.textContent="I am a Full Stack Developer.";
console.log(des.textContent)

let id=document.querySelectorAll("#details")
console.log(id);

let con=document.querySelector("#details");
con.innerHTML="<p>Skills: JavaScript, React, Node.js</p> <strong>Hello Students!</strong> <span class=badge>Verified Developer</span>";
console.log(con);

con.textContent="<strong>Hello Students!</strong>";
console.log(con);