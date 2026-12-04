var users=[
    {
        name:"John Doe",
        gender:"Male",
        image:"john.png"
    },
    {
        name:"Jane Smith",
        gender:"Female",
        image:"jane.png"
    },
      {
        name:"Alice Johnson",
        gender:"Female",
        image:"image.png"
}
]
var card=0;
function toggle(){
    card=(card+1)%users.length;
    var userImage = document.getElementById("user-image");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");

    userImage.src = users[card].image;
    userName.innerHTML = users[card].name;
    userGender.innerHTML = users[card].gender;
}
function randomUser() {

    fetch("https://randomuser.me/api/")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            var userImage = document.getElementById("user-image");
            var userName = document.getElementById("user-name");
            var userGender = document.getElementById("user-gender");

            userImage.src = data.results[0].picture.large;
            userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;
        })
        .catch(function(err) {
            console.log(err);
        });
}
function myrandomUser() {

    fetch("/api/users/random")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            var userImage = document.getElementById("user-image");
            var userName = document.getElementById("user-name");
            var userGender = document.getElementById("user-gender");

            userImage.src = data.image;
            userName.innerHTML = data.name;
            userGender.innerHTML = data.gender;
        })
        .catch(function(err) {
            console.log(err);
        });
}

