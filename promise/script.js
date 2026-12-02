try {
  console.log(a);
  console.log("hello world");
} catch (err) {
  console.log("something went wrong", err);
}

// Case 2
const brokenData = '{"name":"Arun"}';
try {
  console.log(brokenData);
  console.log(JSON.parse(brokenData));
} catch (err) {
  console.log("Invalid JSON format");
}

var name = "john doe";
console.log(name.split());

localStorage.clear();
localStorage.setItem("name", "john");
localStorage.setItem("age", 32);

sessionStorage.setItem("session", "sample");
