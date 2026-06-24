const users = [
    {
        name: "amisha rathore",
        pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
        bio: "silent chaos in a loud world 🌑🖤 | not for everyone"
    },

    {
        name: "kiara mehta",
        pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
        bio: "main character energy 🎬 | coffee > everything ☕✨"
    },

    {
        name: "isha oberoi",
        pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
        bio: "walking through dreams in doc martens ☁🖤 | late night thinker"
    },

    {
        name: "ojin oklawa",
        pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
        bio: "too glam to give a damn 💅 | filter free soul"
    },

    {
        name: "zara khan",
        pic: "https://i.pinimg.com/736x/8f/57/8a/8f578a2e3c1c9e7d5d9b0a5f4d2e7c11.jpg",
        bio: "sunsets, playlists & good vibes 🌅🎵"
    },

    {
        name: "aarav sharma",
        pic: "https://i.pinimg.com/736x/72/4f/9d/724f9d7fcb8a7f0d6c3f47c4bdb82a5d.jpg",
        bio: "building dreams one bug at a time 💻🚀"
    }
];
function Showusers(arr){
    arr.forEach(function(){
        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = users.pic;
        img.classList.add("bg-img");
        img.alt = "user";
        const blurredLayer = document.createElement("div");
        blurredLayer.style.backgroundImage = `url${users.pic}`;
        blurredLayer.classList.add("blurred-layer");
        const content = document.createElement("div");
        content.classList.add("content");
        const h3 = document.createElement("h3");
        h3.textContent = users.name;
        const p = document.createElement("p");
        p.textContent = users.bio;
        content.appendChild(h3);
        content.appendChild(p);
        card.appendChild(img);
        card.appendChild(blurredLayer);
        card.appendChild(content);
        document.body.appendChild(card);
        document.querySelector(".cards").appendChild(card);
    })
};
Showusers(users);
let inp =document.querySelector(".inp");
inp.addEventListener("input",()=>{
    let newUsers= users.filter((user)=>{
        if (user.name.startsWith(inp.value)){
            return user.name.startsWith(inp.value);
        }
        else{
            return false;
        };
    });
    document.querySelector(".cards").innerHTML="";
    Showusers(newUsers);
    if(newUsers.length===0){
        document.querySelector(".no-users").style.display="block";
    }
    else{
        document.querySelector(".no-users").style.display = "none";
    };


});

