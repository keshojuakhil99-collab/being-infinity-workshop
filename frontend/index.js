var users=[
    {
        name:"John Doe",
        gender:"Male",
        image:"male.jpeg"
    },
    {
        name:"Jane Doe",
        gender:"Female",
        image:"female.jpeg"
    }
]

var curId=0;

function toggleUser(){
    if(curId==0){
        curId=1;
    }else{
        curId=0;
    }

    var userImage=document.querySelector("img");
    var userName=document.querySelector("h3");
    var userGender=document.querySelector("p");
    userImage.src=users[curId].image;
    userName.innerHTML=users[curId].name;
    userGender.innerHTML=users[curId].gender;
    
}
function randomUser(){

    fetch("https://randomuser.me/api/")
        .then(function(res){
            return res.json();
        })
        .then(function(data){

            var userImage = document.getElementById("img");
            var userName = document.getElementById("h3");
            var userGender = document.getElementById("p");

            userImage.src = data.results[0].picture.large;
            userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;

        })
        .catch(function(err){
            console.log(err);
        })

}