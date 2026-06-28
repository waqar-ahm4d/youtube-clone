// 1. Mock Data: Bilkul wesa data jesa YouTube API hume dega
import { data } from "./videos_data.js";

const video_grid_container = document.getElementById("video_grid_container");

function render_videos(videos) {
    video_grid_container.innerHTML = "";
    videos.forEach(video => {
        const card_html = `
            <div class="video_card" data-id="${video.id}">
                <div class="thumbnail_wrapper">
                    <img src="${video.thumbnail}" alt="Thumbnail" class="video_thumbnail">
                    <span class="video_duration">${video.duration}</span>
                </div>
                <div class="video_details_wrapper">
                    <div class="channel_avatar"></div>
                    <div class="text_details">
                        <h3 class="video_title">${video.title}</h3>
                        <p class="channel_name">${video.channel_name}</p>
                        <p class="video_metadata">${video.views} views • ${video.time_ago}</p>
                    </div>
                    <span class="options_dots">⋮</span>
                </div>
            </div>
        `;
        
        video_grid_container.innerHTML += card_html;
    });
}
render_videos(data);