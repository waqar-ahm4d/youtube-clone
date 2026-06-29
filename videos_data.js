export const data = [
    {
        id: "v1",
        title: "JavaScript Tutorial Full Course - Beginner to Pro",
        channel_name: "SuperSimpleDev",
        views: "8.9M",
        time_ago: "2 years ago",
        duration: "22:15",
        thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500"
    },
    {
        id: "v2",
        title: "Tooltips & Menus With No JavaScript – CSS Anchor Positioning",
        channel_name: "Pixel Grid UI",
        views: "2.6K",
        time_ago: "1 day ago",
        duration: "7:44",
        thumbnail: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=500"
    },
    {
        id: "v3",
        title: "JavaScript DOM Manipulation – Full Course for Beginners",
        channel_name: "freeCodeCamp.org",
        views: "1.4M",
        time_ago: "3 years ago",
        duration: "2:41:21",
        thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500"
    },
    {
        id: "v1",
        title: "JavaScript Tutorial Full Course - Beginner to Pro",
        channel_name: "SuperSimpleDev",
        views: "8.9M",
        time_ago: "2 years ago",
        duration: "22:15",
        thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500"
    },
    {
        id: "v2",
        title: "Tooltips & Menus With No JavaScript – CSS Anchor Positioning",
        channel_name: "Pixel Grid UI",
        views: "2.6K",
        time_ago: "1 day ago",
        duration: "7:44",
        thumbnail: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=500"
    },
    {
        id: "v3",
        title: "JavaScript DOM Manipulation – Full Course for Beginners",
        channel_name: "freeCodeCamp.org",
        views: "1.4M",
        time_ago: "3 years ago",
        duration: "2:41:21",
        thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500"
    },
    {
        id: "v1",
        title: "JavaScript Tutorial Full Course - Beginner to Pro",
        channel_name: "SuperSimpleDev",
        views: "8.9M",
        time_ago: "2 years ago",
        duration: "22:15",
        thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500"
    },
    {
        id: "v2",
        title: "Tooltips & Menus With No JavaScript – CSS Anchor Positioning",
        channel_name: "Pixel Grid UI",
        views: "2.6K",
        time_ago: "1 day ago",
        duration: "7:44",
        thumbnail: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=500"
    },
    {
        id: "v3",
        title: "JavaScript DOM Manipulation – Full Course for Beginners",
        channel_name: "freeCodeCamp.org",
        views: "1.4M",
        time_ago: "3 years ago",
        duration: "2:41:21",
        thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500"
    }
];


// const API_KEY = "AIzaSyCj4yi6FO-Z8Lx0v1M7fN6g3UYGYcTh0BE"; 
// // JavaScript keyword se related videos mangwane ke liye URL
// const BASE_URL = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=50&q=javascript&type=video&key=${API_KEY}`;

// const video_grid_container = document.getElementById("video_grid_container");

// async function fetch_live_videos() {
//     try {
//         const response = await fetch(BASE_URL);
//         if (!response.ok) {
//             throw new Error("API request failed! Check your API key.");
//         }
//         const data = await response.json();
//         render_live_videos(data.items);
//     } catch (error) {
//         console.error("Error fetching data:", error);
//         video_grid_container.innerHTML = `<p style="color: red; padding: 2rem;">Error: ${error.message}</p>`;
//     }
// }
// function render_live_videos(videos) {
//     video_grid_container.innerHTML = "";
//     videos.forEach(video => {
//         const snippet = video.snippet;
//         const video_id = video.id.videoId;
//         const title = snippet.title;
//         const channel_name = snippet.channelTitle;
//         const thumbnail = snippet.thumbnails.medium.url;
//         const published_at = new Date(snippet.publishedAt).toLocaleDateString();

//         const card_html = `
//             <div class="video_card" data-id="${video_id}">
//                 <div class="thumbnail_wrapper">
//                     <img src="${thumbnail}" alt="${title}" class="video_thumbnail">
//                     <span class="video_duration">Live</span>
//                 </div>
//                 <div class="video_details_wrapper">
//                     <div class="channel_avatar"></div>
//                     <div class="text_details">
//                         <h3 class="video_title">${title}</h3>
//                         <p class="channel_name">${channel_name}</p>
//                         <p class="video_metadata">${published_at}</p>
//                     </div>
//                     <span class="options_dots">⋮</span>
//                 </div>
//             </div>
//         `;
        
//         video_grid_container.innerHTML += card_html;
//     });
// }

// fetch_live_videos();
