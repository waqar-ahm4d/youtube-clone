// YouTube API Credentials
const API_KEY = "AIzaSyCj4yi6FO-Z8Lx0v1M7fN6g3UYGYcTh0BE";

let current_search_query = "javascript";
const SEARCH_URL = (query) =>
  `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=12&q=${encodeURIComponent(query)}&type=video&key=${API_KEY}`;
const VIDEOS_DETAILS_URL = (ids) =>
  `https://www.googleapis.com/youtube/v3/videos?part=statistics,contentDetails&id=${ids}&key=${API_KEY}`;
const CHANNELS_DETAILS_URL = (ids) =>
  `https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${ids}&key=${API_KEY}`;

const video_grid_container = document.getElementById("video_grid_container");

// Helper 1: Relative Time Formatter ("2 days ago")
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
    minute: 60,
  };

  for (const [unit, value] of Object.entries(intervals)) {
    const time_count = Math.floor(seconds_diff / value);
    if (time_count >= 1) {
      return `${time_count} ${unit}${time_count > 1 ? "s" : ""} ago`;
    }
  }
  return "Just now";
}

// Helper 2: Real Views Formatter (e.g., 12500 -> "12K")
function format_views(views_count) {
  if (!views_count) return "0 views";
  const num = Number(views_count);
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M views";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K views";
  }
  return num + " views";
}

// Helper 3: ISO 8601 Duration Formatter (PT14M32S -> 14:32)
// function format_duration(iso_duration) {
//   const match = iso_duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
//   if (!match) return "0:00";

//   const hours = match[1] ? match[1] : 0;
//   const minutes = match[2] ? match[2] : 0;
//   const seconds = match[3] ? match[3] : 0;

//   let result = "";
//   if (hours > 0) {
//     result += `${hours}:${minutes.toString().padStart(2, "0")}:`;
//   } else {
//     result += `${minutes}:`;
//   }
//   result += seconds.toString().padStart(2, "0");
//   return result;
// }
function format_duration(iso_duration) {
    // Agar duration undefined ya null ho (Jaise live streams ya bugs mein hota hai)
    if (!iso_duration) return "Live";
    
    const match = iso_duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return "0:00";
    
    const hours = (match[1] ? match[1] : 0);
    const minutes = (match[2] ? match[2] : 0);
    const seconds = (match[3] ? match[3] : 0);

    let result = "";
    if (hours > 0) {
        result += `${hours}:${minutes.toString().padStart(2, '0')}:`;
    } else {
        result += `${minutes}:`;
    }
    result += seconds.toString().padStart(2, '0');
    return result;
}

// Main Engine: Fetch Live Data (3-Way API Pipeline)
async function fetch_live_videos(query) {
  try {
    video_grid_container.innerHTML = `
            <div class="loader_container">
                <div class="youtube_spinner"></div>
            </div>
        `;
    // Step A: Search Videos
    const search_response = await fetch(SEARCH_URL(query));
    if (!search_response.ok) throw new Error("Search request failed!");
    const search_data = await search_response.json();
    const search_items = search_data.items;

    // Extract and aggregate Video IDs and Channel IDs
    const video_ids = search_items.map((item) => item.id.videoId).join(",");
    const channel_ids = [
      ...new Set(search_items.map((item) => item.snippet.channelId)),
    ].join(",");

    // Step B: Bulk request for Real Views & Durations
    const details_response = await fetch(VIDEOS_DETAILS_URL(video_ids));
    if (!details_response.ok) throw new Error("Details request failed!");
    const details_data = await details_response.json();

    // Step C: Bulk request for Real Channel Logos
    const channels_response = await fetch(CHANNELS_DETAILS_URL(channel_ids));
    if (!channels_response.ok)
      throw new Error("Channels profile request failed!");
    const channels_data = await channels_response.json();

    // Data merge aur final render
    render_live_videos(search_items, details_data.items, channels_data.items);
  } catch (error) {
    console.error("Error:", error);
    video_grid_container.innerHTML = `<p style="color: red; padding: 2rem;">Error: ${error.message}</p>`;
  }
}

// Dynamic UI Builder with Real Channel Avatars
function render_live_videos(search_items, details_items, channel_items) {
  video_grid_container.innerHTML = "";

  search_items.forEach((video) => {
    const snippet = video.snippet;
    const video_id = video.id.videoId;
    const channel_id = snippet.channelId;
    const title = snippet.title;
    const channel_name = snippet.channelTitle;
    const thumbnail = snippet.thumbnails.medium.url;
    const time_ago_text = get_time_ago(snippet.publishedAt);

    // Find matches in details and channels responses
    const details = details_items.find((item) => item.id === video_id);
    const channel_info = channel_items.find((item) => item.id === channel_id);

    const real_views = details
      ? format_views(details.statistics.viewCount)
      : "0 views";
    const real_duration = details
      ? format_duration(details.contentDetails.duration)
      : "0:00";

    // Fetch real channel avatar URL from snippet metadata
    const real_avatar_url = channel_info
      ? channel_info.snippet.thumbnails.default.url
      : "";

    const card_html = `
            <div class="video_card" data-id="${video_id}">
                <div class="thumbnail_wrapper">
                    <img src="${thumbnail}" alt="${title}" class="video_thumbnail">
                    <span class="video_duration">${real_duration}</span>
                </div>
                <div class="video_details_wrapper">
                    <img src="${real_avatar_url}" alt="${channel_name}" class="channel_avatar" onerror="this.style.display='none'">
                    <div class="text_details">
                        <h3 class="video_title">${title}</h3>
                        <p class="channel_name">${channel_name}</p>
                        
                        <div class="yt_metadata_row" role="group">
                            <span class="metadata_text" role="text">${real_views}</span>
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

fetch_live_videos(current_search_query);
// ==========================================
// FILTER TAGS INTERACTION ENGINE
// ==========================================

// 1. Saare tag buttons ko DOM se select karain
const filter_tags = document.querySelectorAll(".tag_btn");

// 2. Har tag par event listener loop lagayen
filter_tags.forEach((tag) => {
  tag.addEventListener("click", (event) => {
    // Pehle purane active tag se highlight class hatao
    const previous_active = document.querySelector(".tag_btn.active_tag");
    if (previous_active) {
      previous_active.classList.remove("active_tag");
    }

    // Current clicked tag ko active karo
    tag.classList.add("active_tag");

    // Clicked tag ka text nikalen (e.g. "JavaScript", "AI")
    let selected_tag_text = tag.textContent.trim();

    // Agar user "All" click kare, to default "javascript" ya basic query par le jao
    if (selected_tag_text.toLowerCase() === "all") {
      selected_tag_text = "javascript";
    }

    video_grid_container.innerHTML = `
            <div class="loader_container">
                <div class="youtube_spinner"></div>
            </div>
        `;

    // Fresh dynamic data lekar ao server se
    fetch_live_videos(selected_tag_text);
  });
});

// ==========================================
// INSTANT SEARCH ENGINE (WITH DEBOUNCING)
// ==========================================

// 1. Search Elements ko DOM se select karain
const search_input = document.querySelector(".search_input");
const search_btn = document.querySelector(".search_btn");

// 2. Debounce Counter Buffer Token Holder
let debounce_timer;

// 3. Main Search Controller Logic Function
function execute_search() {
  const query_text = search_input.value.trim();

  // Agar input khali ho to default search run karo
  if (query_text === "") {
    fetch_live_videos("javascript");
    return;
  }

  // Filter tags mein se active highlight hata do kyun ke ab user custom search kar raha hai
  const active_tag = document.querySelector(".tag_btn.active_tag");
  if (active_tag) {
    active_tag.classList.remove("active_tag");
  }

  // Request fresh fetch dispatch
  fetch_live_videos(query_text);
}

// 4. Input listener: Search As You Type
search_input.addEventListener("input", () => {
  // Purana timer clear karo agar user ne abhi dabana jari rakha hua hai
  clearTimeout(debounce_timer);

  // Naya 600ms ka wait lagao
  debounce_timer = setTimeout(() => {
    execute_search();
  }, 600);
});

// 5. Button Click Backup: Agar user instant button daba de
search_btn.addEventListener("click", () => {
  clearTimeout(debounce_timer); // Instant execute, no waiting
  execute_search();
});

// 6. Enter Key Handler: Agar user input par enter mardey
search_input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    clearTimeout(debounce_timer);
    execute_search();
  }
});

// ==========================================
// ADVANCED SUGGESTIONS & SEARCH ENGINE
// ==========================================
// ==========================================
// UNIFIED INSTANT SEARCH & LIVE SUGGESTIONS ENGINE
// ==========================================

// const search_input = document.querySelector(".search_input");
// const search_btn = document.querySelector(".search_btn");
// const suggestions_box = document.getElementById("suggestions_box_panel");

// let search_debounce_timer;
// let suggestions_debounce_timer;

// // 1. Core API: Fetch Live Suggestions directly using raw dynamic un-blocked endpoint
// async function fetch_live_global_suggestions(query) {
//     if (!query.trim()) {
//         suggestions_box.style.display = "none";
//         return;
//     }

//     try {
//         // Universally accessible text autocomplete extraction system without headers block
//         const public_feed_url = `https://api.allorigins.win/get?url=${encodeURIComponent(
//             `https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=${query}`
//         )}`;
        
//         const response = await fetch(public_feed_url);
//         if (!response.ok) return;
//         const res_data = await response.json();
        
//         // Firefox core parser response clean matrix array format retrieval
//         const parsed_content = JSON.parse(res_data.contents);
//         const suggestion_list = parsed_content[1]; // Index 1 contains clean text array Strings

//         render_live_dropdown_ui(suggestion_list);
//     } catch (err) {
//         console.warn("Suggestions network lag handled gracefully.");
//     }
// }

// // 2. Render System for Dropdown List Boxes
// function render_live_dropdown_ui(list) {
//     if (!list || list.length === 0) {
//         suggestions_box.style.display = "none";
//         return;
//     }

//     suggestions_box.innerHTML = "";
//     suggestions_box.style.display = "block";

//     // Dynamic clean map loading entries max 7
//     list.slice(0, 7).forEach(item_text => {
//         const row = document.createElement("div");
//         row.className = "suggestion_item";
//         row.innerHTML = `<span class="suggestion_icon">🔍</span> <span>${item_text}</span>`;
        
//         // Interaction handler
//         row.addEventListener("click", () => {
//             search_input.value = item_text;
//             suggestions_box.style.display = "none";
//             clearTimeout(search_debounce_timer);
//             execute_live_app_search(item_text);
//         });

//         suggestions_box.appendChild(row);
//     });
// }

// // 3. Central Controller Search Pipeline Execution
// function execute_live_app_search(query) {
//     const final_query = query.trim();
//     if (!final_query) return;

//     // Filter bar highlight clear logic
//     const active_tag = document.querySelector(".tag_btn.active_tag");
//     if (active_tag) active_tag.classList.remove("active_tag");

//     fetch_live_videos(final_query);
// }

// // 4. Combined Listener for Real Instant Search Engine Matrix
// search_input.addEventListener("input", () => {
//     const current_value = search_input.value;

//     // Buffer cleanup checks
//     clearTimeout(suggestions_debounce_timer);
//     clearTimeout(search_debounce_timer);

//     if (!current_value.trim()) {
//         suggestions_box.style.display = "none";
//         return;
//     }

//     // A. Dynamic Dropdown Engine (Trigger instant fast feedbacks)
//     suggestions_debounce_timer = setTimeout(() => {
//         fetch_live_global_suggestions(current_value);
//     }, 150);

//     // B. Live Background Video Swapper (Instant search as you type)
//     search_debounce_timer = setTimeout(() => {
//         execute_live_app_search(current_value);
//     }, 600); // 600ms boundary lines wait for steady typed inputs
// });

// // 5. Hard Execution Trigger Backups (Buttons + Enter)
// search_btn.addEventListener("click", () => {
//     suggestions_box.style.display = "none";
//     clearTimeout(search_debounce_timer);
//     execute_live_app_search(search_input.value);
// });

// search_input.addEventListener("keydown", (e) => {
//     if (e.key === "Enter") {
//         suggestions_box.style.display = "none";
//         clearTimeout(search_debounce_timer);
//         execute_live_app_search(search_input.value);
//     }
// });

// // 6. Global Blur View Interface Resets
// document.addEventListener("click", (e) => {
//     if (!search_input.contains(e.target) && !suggestions_box.contains(e.target)) {
//         suggestions_box.style.display = "none";
//     }
// });