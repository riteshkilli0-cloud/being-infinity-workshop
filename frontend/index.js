// alert("warning");
var user=[
    {
        "name":"5 rozz",
        "gender":"male",
        "image":"Firoz.jpeg"
    },
    {
        "name":"6 rozz",
        "gender":"Hemale",
        "image":"praveen.png"
    },
    {
        "name":"jane",
        "gender":"female",
        "image":"jane.png"
    }
]
var curid=0;

function toggleUser(){
curid = (curid +1) % user.length;
var userImage = document.getElementById("user-image");
var userName = document.getElementById("user-name");
var userGender = document.getElementById("user-gender");

userImage.src=user[curid].image;
userName. innerHTML=user[curid].name;
userGender. innerHTML=user[curid].gender;
}


function randomUser(){
    fetch("https://randomuser.me/api/")
        .then(function(res){
            return res.json(); 
        })
        .then(function(data){
            var user = data.results[0];
            var userImage=document.getElementById("user-image");
            var userName=document.getElementById("user-name");
            var userGender=document.getElementById("user-gender");
            userImage.src=data.results[0].picture.large;
            userName.innerHTML=data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML=data.results[0].gender;
        })
        .catch(function(error){
            console.log("Error fetching random user:", error);
        })
        

}