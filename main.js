var users = [];
function numberOfUsers() {
  return users.length;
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
  var id = window.prompt("Enter id");
  var newBalance = window.prompt("Enter balance");
  users.find(user => user.id == id)
  if (user)
    balance = newBalance;
  else
    console.log("User not found");
}
function deleteUserById() {
  var id = window.prompt("Enter id");
  users.filter(user => user.id != id)
}
