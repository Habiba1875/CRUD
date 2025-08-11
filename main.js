var users = [];
function numberOfUsers() {
  lngth = users.length
  return lngth;
}

function addUsers() {
  var cnt = window.prompt("Enter number of users you want to add");
  for (var i = 0; i < cnt; i++) {
    var name = window.prompt("Enter name");
    var id = window.prompt("Enter id");
    var balance = window.prompt("Enter balance");
    users.push({ name: name, id: id, balance: balance });
  }
}
function editBalacneById() {
  var id = window.prompt("Enter id to edit balance");
  var newBalance = window.prompt("Enter balance");
  user = users.find(user => user.id == id)
  if (user)
    user.balance = newBalance;
  else
    console.log("User not found");
}
function deleteUserById() {
  var id = window.prompt("Enter id to delete");
  users = users.filter(user => user.id != id)
}
console.log(numberOfUsers())
addUsers()
console.log(users)
console.log(numberOfUsers())
editBalacneById()
console.log(users)
deleteUserById()
console.log(users)
console.log(numberOfUsers())
