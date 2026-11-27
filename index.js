const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

<<<<<<< HEAD

const postRender = document.getElementById("posts")
const likeBtn = document.getElementById("like-btn")

=======
const postRender = document.getElementById("posts")
>>>>>>> a4adc15bae38eac6e2aaa067ba97b4e2f9691009

let innerHTMLText = ""

for (let i=0; i<posts.length; i++) {
    innerHTMLText += `
    <section>
        <div class="acc-post-mod">
            <img class="acc-icon" src="${posts[i].avatar}">
            <p class="acc-name"><span class="bold-text">${posts[i].name}</span><br class="small-text">${posts[i].location}</br></p>
        </div>

        <img class="img-post" src="${posts[i].post}">

        <div class="info-post-mod"> 
            <img class="interaction-icon" src="images/icon-heart.png">
            <img class="interaction-icon" src="images/icon-comment.png">
            <img class="interaction-icon" src="images/icon-dm.png">
            <p class="likes"><span class="bold-text">${posts[i].likes} likes</span></p>
            <p class="comment"><span class="bold-text">${posts[i].username}</span> ${posts[i].comment}</p>
        </div>
    </section>
    `
}

postRender.innerHTML = innerHTMLText
