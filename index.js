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

const postRender = document.getElementById("posts")

let innerHTMLText = ""

for (let i=0; i<posts.length; i++) {
    innerHTMLText += `
    <section>
        <div class="acc-post-mod">
            <img class="acc-icon" src="${posts[i].avatar}" alt="image of ${posts[i].name} (oldagram user) that posted the post">
            <p class="acc-name"><span class="bold-text">${posts[i].name}</span><br><span class="small-text">${posts[i].location}</span></p>
        </div>

        <img class="img-post" src="${posts[i].post}" alt="a post from ${posts[i].name} (oldagram user)">

        <div class="info-post-mod"> 
            <button class="icon-btn" aria-label="like">
                <img class="interaction-icon" src="images/icon-heart.png" alt="like-img as button">
            </button>
            <button class="icon-btn" aria-label="comment">
                <img class="interaction-icon" src="images/icon-comment.png" alt="comment-img as button"> 
            </button>
            <button class="icon-btn" aria-label="dm">
                <img class="interaction-icon" src="images/icon-dm.png" alt="dm-img as button">
            </button>
            <p class="likes"><span class="bold-text">${posts[i].likes} likes</span></p>
            <p class="comment"><span class="bold-text">${posts[i].username}</span> ${posts[i].comment}</p>
        </div>
    </section>
    `
}

postRender.innerHTML = innerHTMLText
