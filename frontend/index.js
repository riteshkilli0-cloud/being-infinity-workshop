// alert("warning");
var user=[
    {
        "name":"5 rozz",
        "gender":"male",
        "image":"223337839.jpeg"
    },
    {
        "name":"6 rozz",
        "gender":"female",
        "image":"praveen.png"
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