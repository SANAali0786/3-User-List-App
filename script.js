// fetch
async function fetchPosts(){
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await response.json();
  return data;
};

//display
async function displayPosts(posts){
  const container = document.querySelector("#user-container");
  container.innerHTML = ' ';
  posts.forEach(function(post){
    const card = document.createElement("div");
    const ptitle = document.createElement("h2");
    const pbody = document.createElement("p");

    ptitle.textContent = post.title;
    pbody.textContent = post.body;
    card.appendChild(ptitle);
    card.appendChild(pbody);
    container.appendChild(card);
  })
}

//init
async function init(){
  try{
  const allpost = await fetchPosts();
  const first5 = allpost.slice(0, 10);
  displayPosts(first5);
  }catch(error){
    console.log("Error:", error);
  }
}

document.addEventListener("DOMContentLoaded", function(){
  const bttn = document.querySelector("#btn");
bttn.addEventListener("click", init);

})
