const API_KEY = "AIzaSyCj4yi6FO-Z8Lx0v1M7fN6g3UYGYcTh0BE"; 
// Initial search target queries
let current_search_query = "javascript";
const get_api_url = (query) => `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=12&q=${encodeURIComponent(query)}&type=video&key=${API_KEY}`;

// DOM Element
const video_grid_container = document.getElementById("video_grid_container");

// Helper Function: ISO Date ko Relative Time ("2 days ago") mein convert karne ke liye
function get_time_ago(date_string) {
    const post_date = new Date(date_string);
    const now = new Date();
    const seconds_diff = Math.floor((now - post_date) / 1000);

    const intervals = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60
    };

    for (const [unit, value] of Object.entries(intervals)) {
        const time_count = Math.floor(seconds_diff / value);
        if (time_count >= 1) {
            return `${time_count} ${unit}${time_count > 1 ? 's' : ''} ago`;
        }
    }
    return "Just now";
}
function generate_mock_views() {
    const types = ['K', 'M'];
    const selected_type = types[Math.floor(Math.random() * types.length)];
    if (selected_type === 'M') {
        return (Math.random() * 4 + 1).toFixed(1) + 'M views'; // 1.0M to 5.0M
    } else {
        return Math.floor(Math.random() * 900 + 10) + 'K views'; // 10K to 910K
    }
}
// 1. API se Data Fetch karne ka function
async function fetch_live_videos(query) {
    try {
        const response = await fetch(get_api_url(query));
        
        if (!response.ok) {
            throw new Error("API request failed! Check your API key.");
        }

        const data = await response.json();
        render_live_videos(data.items);
    } catch (error) {
        console.error("Error fetching data:", error);
        video_grid_container.innerHTML = `<p style="color: red; padding: 2rem;">Error: ${error.message}</p>`;
    }
}


function render_live_videos(videos) {
    video_grid_container.innerHTML = "";

    videos.forEach(video => {
        const snippet = video.snippet;
        const video_id = video.id.videoId;
        const title = snippet.title;
        const channel_name = snippet.channelTitle;
        const thumbnail = snippet.thumbnails.medium.url;
        const dynamic_views = generate_mock_views();
        
        // Raw date ko dynamic time format mein convert kiya
        const time_ago_text = get_time_ago(snippet.publishedAt);
        const avatar_url = `https://ui-avatars.com/api/?name=${encodeURIComponent(channel_name)}&background=random&color=fff&rounded=true`;

        const card_html = `
            <div class="video_card" data-id="${video_id}">
                <div class="thumbnail_wrapper">
                    <img src="${thumbnail}" alt="${title}" class="video_thumbnail">
                    <span class="video_duration">Live</span>
                </div>
                <div class="video_details_wrapper">
                    <img src="${avatar_url}" alt="${channel_name}" class="channel_avatar">
                    <div class="text_details">
                        <h3 class="video_title">${title}</h3>
                        <p class="channel_name">${channel_name}</p>
                        <div class="yt_metadata_row" role="group">
                            <span class="metadata_text" role="text">${dynamic_views}</span>
                            <span aria-hidden="true" class="metadata_delimiter"> • </span>
                            <span class="metadata_text" role="text">${time_ago_text}</span>
                        </div>
                    </div>
                    <span class="options_dots">⋮</span>
                </div>
            </div>
        `;
        
        video_grid_container.innerHTML += card_html;
    });
}

// Page load hote hi run karein
fetch_live_videos(current_search_query);