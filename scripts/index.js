// remove active class
function removeActiveClass() {
  const activeButtons = document.getElementsByClassName('active');

  for(const activeButton of activeButtons) {
    activeButton.classList.remove('active');
  }
}

// fetch categories
function fetchCategories() {
  fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
  .then((res) => res.json())
  .then((data) => showCategories(data.categories))
}

// fetch videos
function fetchVideos() {
  fetch('https://openapi.programming-hero.com/api/phero-tube/videos')
  .then((res) => res.json())
  .then((data) => {
    removeActiveClass();
    document.getElementById('btn-all-videos').classList.add('active');
    showVideos(data.videos)
  })
}

// fetch videos by category
const fetchVideosByCategory = (categoryId) => {
  const url = `https://openapi.programming-hero.com/api/phero-tube/category/${categoryId}`;

  fetch(url)
  .then((res) => res.json())
  .then((data) => {
    removeActiveClass();

    const clickedBtn = document.getElementById(`btn-${categoryId}`);
    clickedBtn.classList.add('active');
    showVideos(data.category)
  })
}

// show categories
function showCategories(categories) {

  const categoryContainer = document.getElementById('category-container');

  for (const categoryObj of categories) {
    const categoryDiv = document.createElement('div');

    categoryDiv.innerHTML = `
      <button id="btn-${categoryObj.category_id}" onclick="fetchVideosByCategory(${categoryObj.category_id})" class="btn btn-sm hover:bg-[#FF1F3D] hover:text-white">${categoryObj.category}</button>
    `

    categoryContainer.appendChild(categoryDiv);
  }
}

// show videos
const showVideos = (videos) => {
  const videoContainer = document.getElementById('video-container');

  videoContainer.innerHTML = "";

  if (videos.length === 0) {
    videoContainer.innerHTML = `
      <div class="py-20 col-span-full flex flex-col justify-center items-center text-center">
        <img class="w-[120px]" src="assets/Icon.png">
        <h2 class="text-2xl font-bold">Oops!! Sorry, There is no content here</h2>
      </div>
    `;

    return;
  }

  videos.forEach(video => {
    const videoCard = document.createElement('div');
    videoCard.innerHTML =  `
      <div class="card bg-base-100">
        <figure class="relative">
          <img class="w-full h-[150px] object-cover"
            src="${video.thumbnail}"
            alt="Shoes" />
          <span class="text-sm absolute bg-black text-white px-2 rounded bottom-2 right-2">3hrs 56 min ago</span>
        </figure>
        <div class="flex gap-3 py-3">
          <div>
            <div class="avatar">
              <div class="ring-primary ring-offset-base-100 w-7 rounded-full ring-1 ring-offset-2">
                <img src="${video.authors[0].profile_picture}" />
              </div>
            </div>
          </div>
          <div>
            <h2 class="text-[16px] font-bold">${video.title}</h2>
            <p class="text-[14px] flex gap-1 text-gray-400">${video.authors[0].profile_name} <img class="w-5" src="https://img.icons8.com/?size=96&id=2sZ0sdlG9kWP&format=png"></p>
            <p class="text-[14px] text-gray-400">${video.others.views} views</p>
          </div>
        </div>
      </div>
    `;

    videoContainer.append(videoCard);
  });
}

fetchCategories();
// fetchVideos();

/* 

  {
    "category_id": "1001",
    "video_id": "aaaa",
    "thumbnail": "https://i.ibb.co/L1b6xSq/shape.jpg",
    "title": "Shape of You",
    "authors": [
        {
            "profile_picture": "https://i.ibb.co/D9wWRM6/olivia.jpg",
            "profile_name": "Olivia Mitchell",
            "verified": ""
        }
    ],
    "others": {
        "views": "100K",
        "posted_date": "16278"
    },
    "description": "Dive into the rhythm of 'Shape of You,' a captivating track that blends pop sensibilities with vibrant beats. Created by Olivia Mitchell, this song has already gained 100K views since its release. With its infectious melody and heartfelt lyrics, 'Shape of You' is perfect for fans looking for an uplifting musical experience. Let the music take over as Olivia's vocal prowess and unique style create a memorable listening journey."
}

*/