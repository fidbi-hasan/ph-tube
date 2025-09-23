
const showLoader = () => {
  document.getElementById('loader').classList.remove('hidden');
  document.getElementById('video-container').classList.add('hidden');
}

const hideLoader = () => {
  document.getElementById('loader').classList.add('hidden');
  document.getElementById('video-container').classList.remove('hidden');
}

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
function fetchVideos(searchText = '') {
  showLoader();

  fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`)
  .then((res) => res.json())
  .then((data) => {
    removeActiveClass();
    document.getElementById('btn-all-videos').classList.add('active');
    showVideos(data.videos)
  })
}

// fetch videos by category
const fetchVideosByCategory = (categoryId) => {
  showLoader();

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

// fetch video details
const fetchVideoDetails = (videoId) => {
  const url = `https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`;

  fetch(url)
  .then((res) => res.json())
  .then((data) => {showVideoDetails(data.video)})
}

// show video details
const showVideoDetails = (video) => {
  /* video posting date formatting code provided by chatGPT */
  const videoPostingDate = new Date(video.others.posted_date * 86400000).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  document.getElementById('video_details').showModal();

  const videoDetailsContainer = document.getElementById('video-details-container');

  videoDetailsContainer.innerHTML = `
    <div class="card bg-base-100">
      <figure>
        <img class="w-full h-[150px] object-cover rounded-lg"
          src="${video.thumbnail}"
          alt="Shoes" />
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
          <p class="text-[14px] flex gap-1 text-gray-400 hover:text-gray-600">${video.authors[0].profile_name} ${video.authors[0].verified ? `<img class="w-5" src="https://img.icons8.com/?size=96&id=2sZ0sdlG9kWP&format=png">` : ''}</p>
          <p class="py-2 text-[13px] text-justify text-gray-500">${video.description}</p>
          <div class="flex gap-3 pt-2">
            <p class="sm:text-[14px] text-[10px] flex gap-1 items-center text-gray-400 hover:text-gray-600"><img class="sm:w-5 w-3" src="https://img.icons8.com/?size=32&id=43798&format=png"> ${video.others.views} views</p>
            <p class="sm:text-[14px] text-[10px] flex gap-1 items-center text-gray-400 hover:text-gray-600"><img class="sm:w-5 w-3" src="https://img.icons8.com/?size=100&id=23&format=png"> Posted on: ${videoPostingDate === 'Invalid Date' ? '1 January 1970' : videoPostingDate}</p>
          </div>
        </div>
      </div>
    </div>
  `;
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

    hideLoader();
    
    return;
  }

  videos.forEach(video => {
    /* video posting date formatting code provided by chatGPT */
    const videoPostingDate = new Date(video.others.posted_date * 86400000).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

    const videoCard = document.createElement('div');
    videoCard.innerHTML =  `
      <div class="card bg-base-100">
        <figure class="relative">
          <img class="w-full h-[150px] object-cover rounded-lg"
            src="${video.thumbnail}"
            alt="Shoes" />
          <span class="text-xs absolute bg-[#00000080] text-white px-2 py-1 rounded bottom-2 right-2">${videoPostingDate === 'Invalid Date' ? '1 January 1970' : videoPostingDate}</span>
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
            <p class="text-[14px] flex gap-1 text-gray-400">${video.authors[0].profile_name} ${video.authors[0].verified ? `<img class="w-5" src="https://img.icons8.com/?size=96&id=2sZ0sdlG9kWP&format=png">` : ''}</p>
            <p class="text-[14px] text-gray-400">${video.others.views} views</p>
          </div>
        </div>
        <button onclick="fetchVideoDetails('${video.video_id}')" class="btn btn-block">View</button>
      </div>
    `;

    videoContainer.append(videoCard);
  });

  hideLoader();
}

// search video by title
document.getElementById('search-input').addEventListener('keyup', (event) => {
  fetchVideos(event.target.value);
});


fetchCategories();
fetchVideos();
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