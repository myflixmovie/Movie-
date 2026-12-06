/*
  WEFLIX CONTENT FILE
  Add/edit content in these THREE sections only:
  1) movies, 2) series, 3) upcomingMovies.

  Movies: { title, year, genre, poster, video, description, trailer? }
  Series: { title, year, genre, poster, description, seasons:[{season,episodes:[{title,video,description?}]}] }
  Upcoming: { title, year, releaseDate, poster, description, trailer }

  Use direct media URLs you own or are authorised to stream. Browser support for
  MKV depends on the browser/device; a native HTML5 player cannot guarantee MKV playback.
*/

// FEATURED SLIDER IMAGES: paste your own image URLs here, in display order.
// Auto-advances every 3.2 seconds and loops continuously: last image -> first image -> second image.
let sliderImages = [
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1797&q=85",
  "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1797&q=85",
  "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1797&q=85"
];

const movies =  [{
                id: "m1",
                title: "Caption Marvel",
                year: "2019",
                genre: "Action • scifi",
                rating: "8.4",
                tag: "2019",
                new: false,
                poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLWpkf3sxeXJKRkZIyKtfLskt5WrQPlWLBwgEKWokJYjB5opUh9yAn9wg1kV-94wJluMlj&s=10",
                description: "Replace with your movie description.",
                video: "https://archive.org/download/captain-marvel-2019-720p-web-dl-x-265-hevc-hevcbay/Captain%20Marvel%202019%20720p%20WEB-DL%20x265%20HEVC-%20HEVCBay.mkv"
            }, {
                id: "m2",
                title: "Spider Man Brand New Day",
                year: "2026",
                genre: "action • Thriller",
                rating: "8.1",
                tag: "NEW",
                new: true,
                poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzqaTkOWcI677xvtNGOKp8MgZkY1Rd8EQKDfo3KDLpnYQu6J--8TiMrT0&s=10",
                description: "Replace with your movie description.",
                video: "https://archive.org/download/spider-man.-brand.-new.-day.-2026.-hdts.v-3.1080p.x-265/Spider-Man.Brand.New.Day.2026.HDTS.v3.1080p.x265-Sunil-KITE-METeam.mkv"
            }, {
                id: "m3",
                title: "Doctor Strange in the Multiverse of Madness",
                year: "2022",
                genre: "action • Thriller",
                rating: "6.3",
                tag: "2022",
                new: false,
                poster: "https://wafuu.com/cdn/shop/files/doctor-strange-in-the-multiverse-of-madness-4k-uhd-3d-blu-ray-set-4522220.jpg?v=1771417388",
                description: "Replace with your movie description.",
                video: "https://archive.org/download/doctor-strange-in-the-multiverse-of-madness-2022-3-d/Doctor%20Strange%20in%20the%20Multiverse%20of%20Madness%202022%20-%203D.ia.mp4"
            },{
                id: "m2",
                title: "Ramayana",
                year: "2026",
                genre: "action • Thriller",
                rating: "8.1",
                tag: "2026",
                new: false,
                poster: "https://upload.wikimedia.org/wikipedia/en/4/48/Ramayana_Part_1_%28poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled",
                description: "Replace with your movie description.",
                video: "https://archive.org/download/movie-link-bd.com-ramayana.-2026.1080p.-hindi.-aac.-hdtc.h-264-1/MovieLinkBD.com%20-%20Ramayana.2026.1080p.Hindi.AAC.HDTC.h264%20%281%29.mp4"
            },  {
                id: "m4",
                title: "Spider-Man: Into the Spider-Verse",
                year: "2018",
                genre: "Adventure",
                rating: "8.5",
                tag: "2018",
                new: false,
                poster: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTBR2u759TwnFw08Ns8gYQdyDYtVi52SY5OVeFWnLgROWSbzMoL",
                description: "Replace with your movie description.",
                video: "https://archive.org/download/spider-man.-into.-the.-spider-verse.-2018.720p.-webrip.x-264-yts.-am/Spider-Man.Into.The.Spider-Verse.2018.720p.WEBRip.x264-%5BYTS.AM%5D.mp4"
            }, 
            
             {
                id: "m5",
                title: "Khalifa",
                year: "2022",
                genre: "action • Thriller",
                rating: "8.1",
                tag: "2026",
                new: false,
                poster: "https://upload.wikimedia.org/wikipedia/en/6/63/Khalifa_film_2026_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
                description: "Replace with your movie description.",
                video: "https://archive.org/download/khalifa-2026-malayalam-hq-hdrip-1080p-hevc-x-265-dd.-1-192-kb/Khalifa%202026%20Malayalam%20HQ%20HDRip%20%231080p%20%23HEVC%20x265%20DD.1%20192Kb.mp4"
            },
            
            
            
            
            
            
            
            
            
            
            
            
            {
                id: "m6",
                title: "Spider-Man: Homecoming",
                year: "2017",
                genre: "Adventure",
                rating: "8.5",
                tag: "2017",
                new: false,
                poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNZmizIrTaCcEfL-_EhNTpetuF8Ncgq70s7BIcY7xWXA&s=10",
                description: "Replace with your movie description.",
                video: "https://archive.org/download/spider-man-homecoming-u-ser-395x/Spider-Man%20Homecoming%20%28uSer395x%29.rar/Spider-Man%20Homecoming%20%28uSer395x%29.mkv"
            }
            ];


const series = [{
                id: "s1",
                title: "Stranger Things",
                year: "2016",
                rating: "8.6",
                genres: "Action • Mystery • horror",
                status: "COMPLETED",
                seasons: 5,
                episodes: 42,
                poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXQgidnZlU2rC4asetvfxMFXgZk6YNb2ykHh85uWoQZQCZoV3vOTxFaGFL&s=10",
                description: "In 1980s Indiana, a group of young friends witness supernatural forces and secret government exploits..",
                data: [{
                    name: "Season 1",
                    eps: [["Episode 1 — The Vanishing of Will Byers", "48 min", "https://archive.org/download/stranger-things-2016-2025/%E2%80%8ESTRANGER%20THINGS%20S1E01.mp4"], ["Episode 2 — The Weirdo on Maple Street", "55 min", "https://archive.org/download/stranger-things-2016-2025/%E2%80%8ESTRANGER%20THINGS%20S1E02.mp4"], ["Episode 3 — Holly Jolly ", "51 min", "https://archive.org/download/stranger-things-2016-2025/%E2%80%8ESTRANGER%20THINGS%20S1E03.mp4"], ["Episode 4 — The Secret", "50 min", "https://archive.org/download/stranger-things-2016-2025/%E2%80%8ESTRANGER%20THINGS%20S1E05.mp4"], ["Episode 5 — The Flea and the Acrobat", "53 min", "https://archive.org/download/stranger-things-2016-2025/%E2%80%8ESTRANGER%20THINGS%20S1E05.mp4"], ["Episode 6 — The Monster", "47 min", "https://archive.org/download/stranger-things-2016-2025/%E2%80%8ESTRANGER%20THINGS%20S1E05.mp4"], ["Episode 7 — The Bathtub ", "43 min", "https://archive.org/download/stranger-things-2016-2025/%E2%80%8ESTRANGER%20THINGS%20S1E07.mp4"], ["Episode 8 — The Upside Down ", "55 min", "https://archive.org/download/stranger-things-2016-2025/%E2%80%8ESTRANGER%20THINGS%20S1E08.mp4"]]
                }, {
                    name: "Season 2",
                    eps: [["Episode 1 — MADJACK", "48 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S2E01.mp4"], ["Episode 2 — Trick or Treat, Freak", "56 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S2E02.mp4"], ["Episode 3 — The Pollywog", "51 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S2E03.mp4"], ["Episode 4 — Will the Wise ", "46 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S2E04.mp4"], ["Episode 5 — Dig Dug ", "58 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S2E05.mp4"], ["Episode 6 — The Spy", "51 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S2E06.mp4"], ["Episode 7 — The Lost Sister", "47 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S2E07.mp4"], ["Episode 8 — The Mind Flaye", "48 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S2E08.mp4"], , ["Episode 9 — The Gate ", "62 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S2E09.mp4"]]
                }, {
                    name: "Season 3",
                    eps: [["Episode 1 — Suzie, Do You Copy? ", "51 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S3E01.mp4"], ["Episode 2 — The Mall Rats", "50 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S3E02.mp4"], ["Episode 3 — The Case of the Missing Lifeguard ", "49min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S3E03.mp4"], , ["Episode 4 — The Sauna Test ", "53 min", "videos/series1/s1e2.mp4"], , ["Episode 5 —  The Flayed", "52 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S3E05.mp4"], , ["Episode 6 — E Pluribus Unum", "60 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S3E06.mp4"], , ["Episode 7 — The Bite ", "59 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S3E07.mp4"], , ["Episode 8 — The Battle of Starcourt", "57 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S3E08.mp4"]]
                }, {
                    name: "Season 4",
                    eps: [["Episode 1 — The Hellfire Club ", "1h 16 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S4E01.mp4"], ["Episode 2 —  Vecna's Curse", "46 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S4E02.mp4"], ["Episode 3 — The Monster and the Superhero", "1hr 3 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S4E03.mp4"], ["Episode 4 — Dear Billy", "1hr 17 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S4E04.mp4"], ["Episode 5 — The Nina Project", "1h 14 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S4E05.mp4"], ["Episode 6 — The Dive", "1hr 13 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S4E06.mp4"], ["Episode 7 —The Massacre at Hawkins Lab ", "1hr 38 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S4E07.mp4"], ["Episode 8 — Papa", "1hr 25 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S4E08.mp4"], ["Episode 9 — The Piggyback", "1hr 22 min", "https://archive.org/download/stranger-things-2016-2025/STRANGER%20THINGS%20S4E09.mp4"]]
                }, {
                    name: "Season 5",
                    eps: [["Episode 1 —  The Crawl", "1hr 8 min", "https://archive.org/download/stranger-things-season-5-episode-8/stranger-things-season-5-episode-1.mp4"], ["Episode 2 — The Vanishing of Holly Wheeler", "54 min", "https://archive.org/download/stranger-things-season-5-episode-8/stranger-things-season-5-episode-2.mp4"], ["Episode 3 — The Turnbow Trap", "1hr 6 min", "https://archive.org/download/stranger-things-season-5-episode-8/stranger-things-season-5-episode-3.mp4"], ["Episode 4 — Sorcerer", "1hr 23 min", "https://archive.org/download/stranger-things-season-5-episode-8/stranger-things-season-5-episode-4.mp4"], ["Episode 5 — Shock Jock", "1hr 8 min", "https://archive.org/download/stranger-things-season-5-episode-8/stranger-things-season-5-episode-5.mp4"], ["Episode 6 —Escape from Camazotz ", "1hr 15 min", "https://archive.org/download/stranger-things-season-5-episode-8/stranger-things-season-5-episode-6.mp4"], ["Episode 7 — The Bridge", "1hr 6 min", "https://archive.org/download/stranger-things-season-5-episode-8/stranger-things-season-5-episode-7.mp4"], ["The Series Finale", "2hr 8 min", "https://archive.org/download/stranger-things-season-5-episode-8/stranger-things-season-5-episode-8.mp4"]]
                }, ]
            },
            {
                id: "s2",
                title: "Stranger Things: Tales From '85",
                year: "2026",
                rating: "5.9",
                genres: "Action • Mystery • horror",
                status: "ONGOING",
                seasons: 2,
                episodes: 18,
                poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQluJCdJ3qAuZscjJCPKS7iwnoICbhg6SM2gr51369wGw&s=10",
                description: "Eleven and the group face new hybrid monsters and remnants from the Upside Down surviving beneath the winter snow",
                data: [
                {
                    name: "Season 1",
                    eps: [["Episode 1 - Welcome to Hawkins", "31 min", "https://archive.org/download/netflix-original-series-stranger-things-tales-from-85-2026-season-01/Netflix%20Original%20Series%20Stranger%20Things%20Tales%20From%2085%20S01E01%20Chapter%20One%20Welcome%20To%20Hawkins%2C%20New%20Kid.mkv"], ["Episode 2 —  Bad Harvest", "32 min", "https://archive.org/download/netflix-original-series-stranger-things-tales-from-85-2026-season-01/Netflix%20Original%20Series%20Stranger%20Things%20Tales%20From%2085%20S01E02%20Chapter%20Two%20Bad%20Harvest.mkv"], ["Episode 3 —  Evolution", "27 min", "https://archive.org/download/netflix-original-series-stranger-things-tales-from-85-2026-season-01/Netflix%20Original%20Series%20Stranger%20Things%20Tales%20From%2085%20S01E03%20Chapter%20Three%20Evolution.mkv"], ["Episode 4 — Evidence", "46 min", "https://archive.org/download/netflix-original-series-stranger-things-tales-from-85-2026-season-01/Netflix%20Original%20Series%20Stranger%20Things%20Tales%20From%2085%20S01E04%20Chapter%20Four%20The%20Confession.mkv"], ["Episode 5 —The Weekly Watcher ", "30 min", "https://archive.org/download/netflix-original-series-stranger-things-tales-from-85-2026-season-01/Netflix%20Original%20Series%20Stranger%20Things%20Tales%20From%2085%20S01E05%20Chapter%20Five%20The%20Weekly%20Watcher.mkv"], ["Episode 6 — A Storm Is Coming", "30 min", "https://archive.org/download/netflix-original-series-stranger-things-tales-from-85-2026-season-01/Netflix%20Original%20Series%20Stranger%20Things%20Tales%20From%2085%20S01E06%20Chapter%20Six%20A%20Storm%20Is%20Coming.mkv"], ["Episode 7 —  Enter the Storm", "30 min", "https://archive.org/download/netflix-original-series-stranger-things-tales-from-85-2026-season-01/Netflix%20Original%20Series%20Stranger%20Things%20Tales%20From%2085%20S01E07%20Chapter%20Seven%20Enter%20The%20Storm.mkv"], ["Episode 8 — The Party ", "30 min", "https://archive.org/download/netflix-original-series-stranger-things-tales-from-85-2026-season-01/Netflix%20Original%20Series%20Stranger%20Things%20Tales%20From%2085%20S01E08%20Chapter%20Eight%20The%20Party%20.mkv"], ["Episode 9 — The Suspect", "30 min", "https://archive.org/download/netflix-original-series-stranger-things-tales-from-85-2026-season-01/Netflix%20Original%20Series%20Stranger%20Things%20Tales%20From%2085%20S01E09%20Chapter%20Nine%20The%20Suspect.mkv"], ["Episode 10 — Countdown", "30 min", "https://archive.org/download/netflix-original-series-stranger-things-tales-from-85-2026-season-01/Netflix%20Original%20Series%20Stranger%20Things%20Tales%20From%2085%20S01E10%20Chapter%20Ten%20Countdown.mkv"]]
                },
                {
                    name: "Season 2",
                    eps: [["Episode 1 - A Haunting in Hawkins ", "32 min", "https://archive.org/download/stranger-things-tales-from-85-S02-2026/Stranger.Things.Tales.from.85.S02E01.1080p.WEB-DL.DUAL.5.1.ia.mp4"], ["Episode 2 - The Mine", "28 min", "https://archive.org/download/stranger-things-tales-from-85-S02-2026/Stranger.Things.Tales.from.85.S02E02.1080p.WEB-DL.DUAL.5.1.ia.mp4"], ["Episode 3 - The Curse of Bloodaxe Bill", "25 min", "https://archive.org/download/stranger-things-tales-from-85-S02-2026/Stranger.Things.Tales.from.85.S02E03.1080p.WEB-DL.DUAL.5.1.ia.mp4"], ["Episode 4 - The Seance", "27 min", "https://archive.org/download/stranger-things-tales-from-85-S02-2026/Stranger.Things.Tales.from.85.S02E04.1080p.WEB-DL.DUAL.5.1.ia.mp4"], ["Episode 5 - Split the Party", "26 min", "https://archive.org/download/stranger-things-tales-from-85-S02-2026/Stranger.Things.Tales.from.85.S02E05.1080p.WEB-DL.DUAL.5.1.ia.mp4"], ["Episod 6 - The Lich ", "27 min", "https://archive.org/download/stranger-things-tales-from-85-S02-2026/Stranger.Things.Tales.from.85.S02E06.1080p.WEB-DL.DUAL.5.1.ia.mp4"], ["Episode 7 - The Golem", "26 min", "https://archive.org/download/stranger-things-tales-from-85-S02-2026/Stranger.Things.Tales.from.85.S02E07.1080p.WEB-DL.DUAL.5.1.ia.mp4"], ["Episode 8 - Count to Five", "28 min", "https://archive.org/download/stranger-things-tales-from-85-S02-2026/Stranger.Things.Tales.from.85.S02E08.1080p.WEB-DL.DUAL.5.1.ia.mp4"]]
                }
                ]
            }];
let upcomingMovies = [
    {
        title: "Avengers: Doomsday",
        year: "2026",
        releaseDate: "Coming 2026",
        poster: "https://m.media-amazon.com/images/M/MV5BNGEwYWZkN2UtOTQ5Mi00MGQzLWEzNjYtMWMyNDBkMTkzMWNkXkEyXkFqcGc@._V1_.jpg",
        description: "Write a short description of the movie here.",
        trailer: "https://youtu.be/irVNGjRFZGk?si=KDLyVt46HYn3RU0U"
    },
    {
        title: "Dune 3",
        year: "2026",
        releaseDate: "Coming 2026",
        poster: "https://i.redd.it/ovb6sgu2t0ch1.jpeg",
        description: "Write a short description of the movie here.",
        trailer: "https://youtu.be/uJqaGLmZpGo?si=06j7tlquCL5HYgYz"
    }
];


/* OMDb MOVIE ADDING — SIMPLE MODE
   To add a movie, add ONE line inside movieLinks:
   "Movie Name": "YOUR_VIDEO_URL",

   Example:
   "Avengers: Endgame": "https://your-authorised-video-url.mp4",

   That's all. Do not enter poster, release date, year, genre or rating.
   OMDb automatically supplies those details when the movie is searched.
   If you leave the video URL empty / do not add a link, the movie will show
   UNDER CONSTRUCTION when opened. Use an authorised direct video URL.
*/
const OMDB_API_KEY = "836f4e32";
const movieLinks = {
  // Add new movies below — keep the comma after each entry.
   "Avengers: Endgame": "https://archive.org/download/avengers-endgame-encore_20261119/Avengers%20Endgame%20Encore.ia.mp4",

 "Interstellar|2014": "https://archive.org/download/mm-new-interstellar-2014-english-720p-blu-ray-x-264-700-mb/%40MM_New%20Interstellar%20%282014%29%20English%20720p%20BluRay%20x264%20700MB.mp4",
 "Naruto the Movie: Ninja Clash in the Land of Snow": "https://archive.org/download/naruto-the-movie-ninja-clash-in-the-land-of-snow-2004-720p-blu-ray/Naruto_the_Movie__Ninja_Clash_in_the_Land_of_Snow_2004_720p_BluRay.mp4",
 "Ben 10: Secret of the Omnitrix": "https://archive.org/download/ben-10-secret-of-the-omnitrix-2007-eye-guy-version/Ben%2010%20Secret%20Of%20The%20Omnitrix%20%282007%29%20Eye%20Guy%20Version.ia.mp4",
   "Deadpool & Wolverine|2024": "https://archive.org/download/deadpoolandwolfie4k/Deadpool%20and%20Wolverine%202024%202160p.mp4",
  "Clayface|2026": "https://archive.org/download/sijjhub-media-3768106296-1794591029/Clayface_2026_720p_3768106296.ia.mp4",
  "Avengers Endgame": "https://archive.org/download/avengers-endgame-encore_20261119/Avengers%20Endgame%20Encore.ia.mp4",

  "Batman Mask of the Phantasm": "https://archive.org/download/20260304_20260304_2348/DCAM%2001%20Batman%20Mask%20of%20the%20Phantasm.ia.mp4",
  "Teen Titans Go! To the Movies": "https://archive.org/download/20260304_20260304_2348/DCAM%2002%20Teen%20Titans%20Go%21%20To%20the%20Movies.ia.mp4",
  "DC League of Super-Pets": "https://archive.org/download/20260304_20260304_2348/DCAM%2003%20DC%20League%20of%20Super-Pets.mp4",
  "Aztec Batman Clash of Empires": "https://archive.org/download/20260304_20260304_2348/DCAM%2004%20Aztec%20Batman%20Clash%20of%20Empires.ia.mp4",
  "Batman & Mr. Freeze Sub-Zero": "https://archive.org/download/20260304_20260304_2348/DCAM%2005%20Batman%20%26%20Mr.%20Freeze%20Sub-Zero.mp4",
  "Batman Beyond Return of the Joker": "https://archive.org/download/20260304_20260304_2348/DCAM%2006%20Batman%20Beyond%20Return%20of%20the%20Joker.mp4",
  "Batman Mystery of the Batwoman": "https://archive.org/download/20260304_20260304_2348/DCAM%2007%20Batman%20Mystery%20of%20the%20Batwoman.mp4",
  "The Batman vs. Dracula": "https://archive.org/download/20260304_20260304_2348/DCAM%2008%20The%20Batman%20vs.%20Dracula.mp4",
  "Superman Brainiac Attacks": "https://archive.org/download/20260304_20260304_2348/DCAM%2009%20Superman%20Brainiac%20Attacks.mp4",
  "Teen Titans Trouble in Tokyo": "https://archive.org/download/20260304_20260304_2348/DCAM%2010%20Teen%20Titans%20Trouble%20in%20Tokyo.mp4",
  "Superman Doomsday": "https://archive.org/download/20260304_20260304_2348/DCAM%2011%20Superman%20Doomsday.mp4",
  "Justice League The New Frontier": "https://archive.org/download/20260304_20260304_2348/DCAM%2012%20Justice%20League%20The%20New%20Frontier.mp4",
  "Batman Gotham Knight": "https://archive.org/download/20260304_20260304_2348/DCAM%2013%20Batman%20Gotham%20Knight.mp4",
  "Wonder Woman (DCAM 14)": "https://archive.org/download/20260304_20260304_2348/DCAM%2014%20Wonder%20Woman.mp4",
  "Green Lantern First Flight": "https://archive.org/download/20260304_20260304_2348/DCAM%2015%20Green%20Lantern%20First%20Flight.mp4",
  "Superman & Batman Public Enemies": "https://archive.org/download/20260304_20260304_2348/DCAM%2016%20Superman%20%26%20Batman%20Public%20Enemies.mp4",
  "Justice League Crisis onTwo Earths": "https://archive.org/download/20260304_20260304_2348/DCAM%2017%20Justice%20League%20Crisis%20onTwo%20Earths.mp4",
  "Batman Under the Red Hood": "https://archive.org/download/20260304_20260304_2348/DCAM%2018%20Batman%20Under%20the%20Red%20Hood.mp4",
  "Superman & Batman Apocalypse": "https://archive.org/download/20260304_20260304_2348/DCAM%2019%20Superman%20%26%20Batman%20Apocalypse.mp4",
  "All-Star Superman": "https://archive.org/download/20260304_20260304_2348/DCAM%2020%20All-Star%20Superman.mp4",
  "Green Lantern Emerald Knights": "https://archive.org/download/20260304_20260304_2348/DCAM%2021%20Green%20Lantern%20Emerald%20Knights.ia.mp4",
  "Batman Year One": "https://archive.org/download/20260304_20260304_2348/DCAM%2022%20Batman%20Year%20One.ia.mp4",
  "Justice League Doom": "https://archive.org/download/20260304_20260304_2348/DCAM%2023%20Justice%20League%20Doom.mp4",
  "Superman vs. The Elite": "https://archive.org/download/20260304_20260304_2348/DCAM%2024%20Superman%20vs.%20The%20Elite.ia.mp4",
  "Batman The Dark Knight Returns, Part 1": "https://archive.org/download/20260304_20260304_2348/DCAM%2025%20Batman%20The%20Dark%20Knight%20Returns%2C%20Part%201.mp4",
  "Batman The Dark Knight Returns, Part 2": "https://archive.org/download/20260304_20260304_2348/DCAM%2026%20Batman%20The%20Dark%20Knight%20Returns%2C%20Part%202.mp4",
  "Justice League The Flashpoint Paradox": "https://archive.org/download/20260304_20260304_2348/DCAM%2028%20Justice%20League%20The%20Flashpoint%20Paradox.ia.mp4",
  "JLA Adventures Trapped in Time": "https://archive.org/download/20260304_20260304_2348/DCAM%2029%20JLA%20Adventures%20Trapped%20in%20Time.mp4",
  "Justice League War": "https://archive.org/download/20260304_20260304_2348/DCAM%2030%20Justice%20League%20War.ia.mp4",
  "Son of Batman": "https://archive.org/download/20260304_20260304_2348/DCAM%2031%20Son%20of%20Batman.ia.mp4",
  "Batman Assault on Arkham": "https://archive.org/download/20260304_20260304_2348/DCAM%2032%20Batman%20Assault%20on%20Arkham.ia.mp4",
  "Justice League Throne of Atlantis": "https://archive.org/download/20260304_20260304_2348/DCAM%2033%20Justice%20League%20Throne%20of%20Atlantis.mp4",
  "Batman vs. Robin": "https://archive.org/download/20260304_20260304_2348/DCAM%2034%20Batman%20vs.%20Robin.mp4",
  "Batman Unlimited Animal Instincts": "https://archive.org/download/20260304_20260304_2348/DCAM%2035%20Batman%20Unlimited%20Animal%20Instincts.mp4",
  "Justice League Gods and Monsters": "https://archive.org/download/20260304_20260304_2348/DCAM%2036%20Justice%20League%20Gods%20and%20Monsters.mp4",
  "Batman Unlimited Monster Mayhem": "https://archive.org/download/20260304_20260304_2348/DCAM%2037%20Batman%20Unlimited%20Monster%20Mayhem.ia.mp4",
  "Batman Bad Blood": "https://archive.org/download/20260304_20260304_2348/DCAM%2038%20Batman%20Bad%20Blood.mp4",
  "Batman The Killing Joke": "https://archive.org/download/20260304_20260304_2348/DCAM%2039%20Batman%20The%20Killing%20Joke.mp4",
  "Batman Return of the Caped Crusaders": "https://archive.org/download/20260304_20260304_2348/DCAM%2040%20Batman%20Return%20of%20the%20Caped%20Crusaders.mp4",
  "DC Super Hero Girls Super Hero High": "https://archive.org/download/20260304_20260304_2348/DCAM%2041%20DC%20Super%20Hero%20Girls%20Super%20Hero%20High.mp4",
  "Justice League vs. Teen Titans": "https://archive.org/download/20260304_20260304_2348/DCAM%2042%20Justice%20League%20vs.%20Teen%20Titans.ia.mp4",
  "DC Super Hero Girls Hero of the Year": "https://archive.org/download/20260304_20260304_2348/DCAM%2043%20DC%20Super%20Hero%20Girls%20Hero%20of%20the%20Year.ia.mp4",
  "Batman Unlimited Mechs vs. Mutants": "https://archive.org/download/20260304_20260304_2348/DCAM%2044%20Batman%20Unlimited%20Mechs%20vs.%20Mutants.ia.mp4",
  "Justice League Dark": "https://archive.org/download/20260304_20260304_2348/DCAM%2045%20Justice%20League%20Dark.mp4",
  "Teen Titans The Judas Contract": "https://archive.org/download/20260304_20260304_2348/DCAM%2046%20Teen%20Titans%20The%20Judas%20Contract.mp4",
  "DC Super Hero Girls Intergalactic Games": "https://archive.org/download/20260304_20260304_2348/DCAM%2047%20DC%20Super%20Hero%20Girls%20Intergalactic%20Games.ia.mp4",
  "Batman and Harley Quinn": "https://archive.org/download/20260304_20260304_2348/DCAM%2048%20Batman%20and%20Harley%20Quinn.mp4",
  "Batman vs. Two-Face": "https://archive.org/download/20260304_20260304_2348/DCAM%2049%20Batman%20vs.%20Two-Face.mp4",
  "Batman Gotham by Gaslight": "https://archive.org/download/20260304_20260304_2348/DCAM%2050%20Batman%20Gotham%20by%20Gaslight.ia.mp4",
  "Suicide Squad Hell to Pay": "https://archive.org/download/20260304_20260304_2348/DCAM%2051%20Suicide%20Squad%20Hell%20to%20Pay.mp4",
  "Batman Ninja": "https://archive.org/download/20260304_20260304_2348/DCAM%2052%20Batman%20Ninja.mp4",
  "The Death of Superman": "https://archive.org/download/20260304_20260304_2348/DCAM%2053%20The%20Death%20of%20Superman.mp4",
  "DC Super Hero Girls Legend of Atlantis": "https://archive.org/download/20260304_20260304_2348/DCAM%2054%20DC%20Super%20Hero%20Girls%20Legend%20of%20Atlantis.mp4",
  "Reign of the Supermen": "https://archive.org/download/20260304_20260304_2348/DCAM%2055%20Reign%20of%20the%20Supermen.mp4",
  "Justice League vs. the Fatal Five": "https://archive.org/download/20260304_20260304_2348/DCAM%2056%20Justice%20League%20vs.%20the%20Fatal%20Five.ia.mp4",
  "Batman vs. Teenage Mutant Ninja Turtles": "https://archive.org/download/20260304_20260304_2348/DCAM%2057%20Batman%20vs.%20Teenage%20Mutant%20Ninja%20Turtles.mp4",
  "Batman Hush": "https://archive.org/download/20260304_20260304_2348/DCAM%2058%20Batman%20Hush.mp4",
  "Teen Titans Go! vs. Teen Titans": "https://archive.org/download/20260304_20260304_2348/DCAM%2059%20Teen%20Titans%20Go%21%20vs.%20Teen%20Titans.mp4",
  "Wonder Woman Bloodlines": "https://archive.org/download/20260304_20260304_2348/DCAM%2060%20Wonder%20Woman%20Bloodlines.ia.mp4",
  "Superman Red Son": "https://archive.org/download/20260304_20260304_2348/DCAM%2061%20Superman%20Red%20Son.mp4",
  "Justice League Dark Apokolips War": "https://archive.org/download/20260304_20260304_2348/DCAM%2062%20Justice%20League%20Dark%20Apokolips%20War.mp4",
  "Superman Man of Tomorrow": "https://archive.org/download/20260304_20260304_2348/DCAM%2063%20Superman%20Man%20of%20Tomorrow.mp4",
  "Batman Soul of the Dragon": "https://archive.org/download/20260304_20260304_2348/DCAM%2064%20Batman%20Soul%20of%20the%20Dragon.mp4",
  "Justice Society World War II": "https://archive.org/download/20260304_20260304_2348/DCAM%2065%20Justice%20Society%20World%20War%20II.mp4",
  "Batman The Long Halloween, Part One": "https://archive.org/download/20260304_20260304_2348/DCAM%2066%20Batman%20The%20Long%20Halloween%2C%20Part%20One.ia.mp4",
  "Batman The Long Halloween, Part Two": "https://archive.org/download/20260304_20260304_2348/DCAM%2067%20Batman%20The%20Long%20Halloween%2C%20Part%20Two.mp4",
  "Injustice": "https://archive.org/download/20260304_20260304_2348/DCAM%2068%20Injustice.ia.mp4",
  "Catwoman Hunted": "https://archive.org/download/20260304_20260304_2348/DCAM%2069%20Catwoman%20Hunted.ia.mp4",
  "Teen Titans Go! & DC Super Hero Girls Mayhem in the Multiverse": "https://archive.org/download/20260304_20260304_2348/DCAM%2070%20Teen%20Titans%20Go%21%20%26%20DC%20Super%20Hero%20Girls%20Mayhem%20in%20the%20Multiverse.mp4",
  "Green Lantern Beware My Power": "https://archive.org/download/20260304_20260304_2348/DCAM%2071%20Green%20Lantern%20Beware%20My%20Power.ia.mp4",
  "Batman and Superman Battle of the Super Sons": "https://archive.org/download/20260304_20260304_2348/DCAM%2072%20Batman%20and%20Superman%20Battle%20of%20the%20Super%20Sons.mp4",
   "Ben 10: Destroy All Aliens": "https://archive.org/download/ben-10-destroy-all-aliens-2012-multi-audio-dd-2.0-720/Ben%2010%20Destroy%20All%20Aliens%20%282012%29%20Multi%20Audio%20DD2.0%20-%20720.mp4",
  
    "Justice Society World War II": "https://archive.org/download/20260304_20260304_2348/DCAM%2065%20Justice%20Society%20World%20War%20II.mp4",
  "Batman The Long Halloween, Part One": "https://archive.org/download/20260304_20260304_2348/DCAM%2066%20Batman%20The%20Long%20Halloween%2C%20Part%20One.ia.mp4",
  "Batman The Long Halloween, Part Two": "https://archive.org/download/20260304_20260304_2348/DCAM%2067%20Batman%20The%20Long%20Halloween%2C%20Part%20Two.mp4",
  "Injustice": "https://archive.org/download/20260304_20260304_2348/DCAM%2068%20Injustice.ia.mp4",
  "Catwoman Hunted": "https://archive.org/download/20260304_20260304_2348/DCAM%2069%20Catwoman%20Hunted.ia.mp4",
  "Teen Titans Go! & DC Super Hero Girls Mayhem in the Multiverse": "https://archive.org/download/20260304_20260304_2348/DCAM%2070%20Teen%20Titans%20Go%21%20%26%20DC%20Super%20Hero%20Girls%20Mayhem%20in%20the%20Multiverse.mp4",
  "Green Lantern Beware My Power": "https://archive.org/download/20260304_20260304_2348/DCAM%2071%20Green%20Lantern%20Beware%20My%20Power.ia.mp4",
  "Batman and Superman Battle of the Super Sons": "https://archive.org/download/20260304_20260304_2348/DCAM%2072%20Batman%20and%20Superman%20Battle%20of%20the%20Super%20Sons.mp4",
  "Legion of Super-Heroes": "https://archive.org/download/20260304_20260304_2348/DCAM%2073%20Legion%20of%20Super-Heroes.ia.mp4",
  "Batman The Doom That Came to Gotham": "https://archive.org/download/20260304_20260304_2348/DCAM%2074%20Batman%20The%20Doom%20That%20Came%20to%20Gotham.mp4",
  "Justice League x RWBY Superheroes and Huntsmen, Part 1": "https://archive.org/download/20260304_20260304_2348/DCAM%2075%20Justice%20League%20x%20RWBY%20Superheroes%20and%20Huntsmen%2C%20Part%201.mp4",
  "Justice League Warworld": "https://archive.org/download/20260304_20260304_2348/DCAM%2076%20Justice%20League%20Warworld.mp4",
  "Justice League x RWBY Superheroes and Huntsmen, Part 2": "https://archive.org/download/20260304_20260304_2348/DCAM%2077%20Justice%20League%20x%20RWBY%20Superheroes%20and%20Huntsmen%2C%20Part%202.mp4",
  "Merry Little Batman": "https://archive.org/download/20260304_20260304_2348/DCAM%2078%20Merry%20Little%20Batman.mp4",
  "Justice League Crisis on Infinite Earths - Part One": "https://archive.org/download/20260304_20260304_2348/DCAM%2079%20Justice%20League%20Crisis%20on%20Infinite%20Earths%20-%20Part%20One.mp4",
  "Justice League Crisis on Infinite Earths - Part Two": "https://archive.org/download/20260304_20260304_2348/DCAM%2080%20Justice%20League%20Crisis%20on%20Infinite%20Earths%20-%20Part%20Two.mp4",
  "Justice League Crisis on Infinite Earths - Part Three": "https://archive.org/download/20260304_20260304_2348/DCAM%2081%20Justice%20League%20Crisis%20on%20Infinite%20Earths%20-%20Part%20Three.mp4",
  "Watchmen Chapter I": "https://archive.org/download/20260304_20260304_2348/DCAM%2082%20Watchmen%20Chapter%20I.ia.mp4",
  "Watchmen Chapter II": "https://archive.org/download/20260304_20260304_2348/DCAM%2083%20Watchmen%20Chapter%20II.mp4",
  "Batman Ninja vs. Yakuza League": "https://archive.org/download/20260304_20260304_2348/DCAM%2084%20Batman%20Ninja%20vs.%20Yakuza%20League.mp4",
  "Superman The Last Son of Krypton": "https://archive.org/download/20260304_20260304_2348/DCAM%2085%20Superman%20The%20Last%20Son%20of%20Krypton.mp4",
  "The Batman & Superman Movie World's Finest": "https://archive.org/download/20260304_20260304_2348/DCAM%2086%20The%20Batman%20%26%20Superman%20Movie%20World%27s%20Finest.mp4",
  "Batman Beyond The Movie": "https://archive.org/download/20260304_20260304_2348/DCAM%2087%20Batman%20Beyond%20The%20Movie.mp4",
  "Vixen The Movie": "https://archive.org/download/20260304_20260304_2348/DCAM%2088%20Vixen%20The%20Movie.mp4",
  "Freedom Fighters The Ray": "https://archive.org/download/20260304_20260304_2348/DCAM%2089%20Freedom%20Fighters%20The%20Ray.ia.mp4",
  "Constantine City of Demons The Movie": "https://archive.org/download/20260304_20260304_2348/DCAM%2090%20Constantine%20City%20of%20Demons%20The%20Movie.mp4",
  "Deathstroke Knight & Dragons The Movie": "https://archive.org/download/20260304_20260304_2348/DCAM%2091%20Deathstroke%20Knight%20%26%20Dragons%20The%20Movie.mp4",
  "Watchmen Tales of the Black Freighter": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.00%20Watchmen%20Tales%20of%20the%20Black%20Freighter.mp4",
  "DC Showcase Superman, Shazam and Black Adam - The Spectre - The Green Arrow": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.01%20DC%20Showcase%20Superman%2C%20Shazam%20and%20Black%20Adam%20-%20The%20Spectre%20-%20The%20Green%20Arrow.mp4",
  "DC Showcase Catwoman": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.02%20DC%20Showcase%20Catwoman.mp4",
  "Superman 75th Anniversary Animated Short": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.03%20Superman%2075th%20Anniversary%20Animated%20Short.mp4",
  "DC Showcase Sgt Rock": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.04%20DC%20Showcase%20Sgt%20Rock.mp4",
  "DC Showcase Death": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.05%20DC%20Showcase%20Death.mp4",
  "DC Showcase - The Phantom Stranger": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.06%20DC%20Showcase%20-%20The%20Phantom%20Stranger.mp4",
  "DC Showcase Adam Strange": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.07%20DC%20Showcase%20Adam%20Strange.mp4",
  "Batman Death in the Family": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.08%20Batman%20Death%20in%20the%20Family.ia.mp4",
  "DC Showcase - Kamandi The Last Boy on Earth": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.09%20DC%20Showcase%20-%20Kamandi%20The%20Last%20Boy%20on%20Earth.mp4",
  "DC Showcase The Losers": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.10%20DC%20Showcase%20The%20Losers.mp4",
  "DC Showcase Blue Beetle": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.11%20DC%20Showcase%20Blue%20Beetle.mp4",
  "Constantine The House of Mystery": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.12%20Constantine%20The%20House%20of%20Mystery.mp4",
  "Catch Me": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.13%20Catch%20Me.mp4",
  "Joker's Playhouse": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.14%20Joker%27s%20Playhouse.mp4",
  "Nightwing and Robin": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.15%20Nightwing%20and%20Robin.mp4",
  "Constantine John Con Noir": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.16%20Constantine%20John%20Con%20Noir.mp4",
  "The Mother Box Origins": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.17%20The%20Mother%20Box%20Origins.mp4",
  "#TheLateBatsby": "https://archive.org/download/20260304_20260304_2348/DCAM%2092.18%20%23TheLateBatsby.mp4",
  "Aquaman King of Atlantis Part One": "https://archive.org/download/20260304_20260304_2348/DCAM%2093.00%20Aquaman%20King%20of%20Atlantis%20Part%20One.mp4",
  "Aquaman King of Atlantis Part Two": "https://archive.org/download/20260304_20260304_2348/DCAM%2093.01%20Aquaman%20King%20of%20Atlantis%20Part%20Two.mp4",
  "Aquaman King of Atlantis Part Three": "https://archive.org/download/20260304_20260304_2348/DCAM%2093.02%20Aquaman%20King%20of%20Atlantis%20Part%20Three.mp4",
  "Superman Shorts Part 01": "https://archive.org/download/20260304_20260304_2348/DCAM%2094.00%20Superman%20Shorts%20Part%2001.mp4",
  "Superman Shorts Part 02": "https://archive.org/download/20260304_20260304_2348/DCAM%2094.01%20Superman%20Shorts%20Part%2002.mp4",
  "Superman Shorts Part 03": "https://archive.org/download/20260304_20260304_2348/DCAM%2094.02%20Superman%20Shorts%20Part%2003.ia.mp4",
  "Superman Shorts Part 04": "https://archive.org/download/20260304_20260304_2348/DCAM%2094.03%20Superman%20Shorts%20Part%2004.mp4",
  "Superman Shorts Part 05": "https://archive.org/download/20260304_20260304_2348/DCAM%2094.04%20Superman%20Shorts%20Part%2005.mp4",
  "Superman Shorts Part 06": "https://archive.org/download/20260304_20260304_2348/DCAM%2094.05%20Superman%20Shorts%20Part%2006.mp4",
  "Superman Shorts Part 07": "https://archive.org/download/20260304_20260304_2348/DCAM%2094.06%20Superman%20Shorts%20Part%2007.mp4",
  
    "Batman Mask of the Phantasm": "https://archive.org/download/20260304_20260304_2348/DCAM%2001%20Batman%20Mask%20of%20the%20Phantasm.ia.mp4",
  "Teen Titans Go! To the Movies": "https://archive.org/download/20260304_20260304_2348/DCAM%2002%20Teen%20Titans%20Go!%20To%20the%20Movies.ia.mp4",
  "Batman Beyond The Movie": "https://archive.org/download/20260304_20260304_2348/DCAM%2087%20Batman%20Beyond%20The%20Movie.mp4",
  "The Dark Knight": "https://archive.org/download/20260304_20260304_2348/DCLM%2020%20The%20Dark%20Knight.mp4",
  "The Batman": "https://archive.org/download/20260304_20260304_2348/DCLM%2040%20The%20Batman.mp4",
  "Iron Man": "https://archive.org/download/20260304_20260304_2348/MLM%2022%20Iron%20Man.mp4",
  "The Amazing Spider-Man": "https://archive.org/download/20260304_20260304_2348/MLM%2032%20The%20Amazing%20Spider-Man.mp4",
  "The Amazing Spider-Man 2": "https://archive.org/download/20260304_20260304_2348/MLM%2037%20The%20Amazing%20Spider-Man%202.mp4",
  "Avengers Age of Ultron": "https://archive.org/download/20260304_20260304_2348/MLM%2041%20Avengers%20Age%20of%20Ultron.mp4",
  "Black Widow": "https://archive.org/download/20260304_20260304_2348/MLM%2065%20Black%20Widow.mp4",
  "Shang-Chi and the Legend of the Ten Rings": "https://archive.org/download/20260304_20260304_2348/MLM%2066%20Shang-Chi%20and%20the%20Legend%20of%20the%20Ten%20Rings.mp4",
  "Spider-Man No Way Home (The More Fun Stuff Version)": "https://archive.org/download/20260304_20260304_2348/MLM%2070%20Spider-Man%20No%20Way%20Home%20%28The%20More%20Fun%20Stuff%20Version%29.mp4",
  "Thor Love and Thunder": "https://archive.org/download/20260304_20260304_2348/MLM%2073%20Thor%20Love%20and%20Thunder.mp4",
  "Black Panther Wakanda Forever": "https://archive.org/download/20260304_20260304_2348/MLM%2074%20Black%20Panther%20Wakanda%20Forever.mp4",
  "Guardians of the Galaxy Volume 3": "https://archive.org/download/20260304_20260304_2348/MLM%2076%20Guardians%20of%20the%20Galaxy%20Volume%203.mp4",
  "Thunderbolts*": "https://archive.org/download/20260304_20260304_2348/MLM%2083%20Thunderbolts%2A%20%2AThe%20New%20Avengers.mp4",
  "The Incredible Hulk": "https://archive.org/download/20260304_20260304_2348/MLM%2091.01%20The%20Incredible%20Hulk.mp4",
  "The Marvels": "https://archive.org/download/20260304_20260304_2348/MLM%2077%20The%20Marvels.mp4",
  "Eternals": "https://archive.org/download/20260304_20260304_2348/MLM%2068%20Eternals.mp4",
  "Thor Ragnarok": "https://archive.org/download/20260304_20260304_2348/MLM%2051%20Thor%20Ragnarok.mp4",
  "Iron Man 3": "https://archive.org/download/20260304_20260304_2348/MLM%2033%20Iron%20Man%203.mp4",
  "Iron Man 2": "https://archive.org/download/20260304_20260304_2348/MLM%2026%20Iron%20Man%202.mp4",
  "Ghost Rider": "https://archive.org/download/20260304_20260304_2348/MLM%2019%20Ghost%20Rider.mp4",
  "Fantastic Four Rise of the Silver Surfer": "https://archive.org/download/20260304_20260304_2348/MLM%2021%20Fantastic%20Four%20Rise%20of%20the%20Silver%20Surfer.mp4",
  "Spider-Man Far from Home": "https://archive.org/download/20260304_20260304_2348/MLM%2063%20Spider-Man%20Far%20from%20Home.mp4",
  "Ant-Man and the Wasp Quantumania": "https://archive.org/download/20260304_20260304_2348/MLM%2075%20Ant-Man%20and%20the%20Wasp%20Quantumania.mp4",
    "The Lego Batman Movie": "https://archive.org/download/20260304_20260304_2348/DCAM%2095.06%20The%20Lego%20Batman%20Movie.ia.mp4",
  "Lego DC Super Hero Girls Brain Drain": "https://archive.org/download/20260304_20260304_2348/DCAM%2095.07%20Lego%20DC%20Super%20Hero%20Girls%20Brain%20Drain.ia.mp4",
  "Lego DC Comics Super Heroes The Flash": "https://archive.org/download/20260304_20260304_2348/DCAM%2095.08%20Lego%20DC%20Comics%20Super%20Heroes%20The%20Flash.mp4",
  "Lego DC Super Hero Girls Super-Villain High": "https://archive.org/download/20260304_20260304_2348/DCAM%2095.09%20Lego%20DC%20Super%20Hero%20Girls%20Super-Villain%20High.ia.mp4",
  "Lego DC Comics Super Heroes Aquaman - Rage of Atlantis": "https://archive.org/download/20260304_20260304_2348/DCAM%2095.10%20Lego%20DC%20Comics%20Super%20Heroes%20Aquaman%20-%20Rage%20of%20Atlantis.ia.mp4",
  "Lego DC Batman - Family Matters": "https://archive.org/download/20260304_20260304_2348/DCAM%2095.11%20Lego%20DC%20Batman%20-%20Family%20Matters.mp4",
  "Lego DC Shazam - Magic and Monsters": "https://archive.org/download/20260304_20260304_2348/DCAM%2095.12%20Lego%20DC%20Shazam%20-%20Magic%20and%20Monsters.mp4",
  "Superman and the Mole Men": "https://archive.org/download/20260304_20260304_2348/DCLM%2001%20Superman%20and%20the%20Mole%20Men.mp4",
  "Batman The Movie": "https://archive.org/download/20260304_20260304_2348/DCLM%2002%20Batman%20The%20Movie.mp4",
  "Superman The Movie": "https://archive.org/download/20260304_20260304_2348/DCLM%2003%20Superman%20The%20Movie.mp4",
  "Superman II": "https://archive.org/download/20260304_20260304_2348/DCLM%2004%20Superman%20II.mp4",
  "Superman II The Richard Donner Cut": "https://archive.org/download/20260304_20260304_2348/DCLM%2005%20Superman%20II%20The%20Richard%20Donner%20Cut.mp4",
  "Swamp-Thing": "https://archive.org/download/20260304_20260304_2348/DCLM%2006%20Swamp-Thing.mp4",
  "Superman III": "https://archive.org/download/20260304_20260304_2348/DCLM%2007%20Superman%20III.mp4",
  "Supergirl": "https://archive.org/download/20260304_20260304_2348/DCLM%2008%20Supergirl.mp4",
  "Superman IV The Quest for Peace": "https://archive.org/download/20260304_20260304_2348/DCLM%2009%20Superman%20IV%20The%20Quest%20for%20Peace.mp4",
  "The Return of Swamp-Thing": "https://archive.org/download/20260304_20260304_2348/DCLM%2010%20The%20Return%20of%20Swamp-Thing.mp4",
  "Batman": "https://archive.org/download/20260304_20260304_2348/DCLM%2011%20Batman.mp4",
  "Batman Returns": "https://archive.org/download/20260304_20260304_2348/DCLM%2012%20Batman%20Returns.mp4",
  "Batman Forever": "https://archive.org/download/20260304_20260304_2348/DCLM%2013%20Batman%20Forever.mp4",
  "Batman & Robin": "https://archive.org/download/20260304_20260304_2348/DCLM%2014%20Batman%20%26%20Robin.mp4",
  "Steel (DCLM 15)": "https://archive.org/download/20260304_20260304_2348/DCLM%2015%20Steel.ia.mp4",
  "Catwoman": "https://archive.org/download/20260304_20260304_2348/DCLM%2016%20Catwoman.mp4",
  "Constantine": "https://archive.org/download/20260304_20260304_2348/DCLM%2017%20Constantine.mp4",
  "Batman Begins": "https://archive.org/download/20260304_20260304_2348/DCLM%2018%20Batman%20Begins.mp4",
  "Superman Return": "https://archive.org/download/20260304_20260304_2348/DCLM%2019%20Superman%20Return.mp4",
  "The Dark Knight": "https://archive.org/download/20260304_20260304_2348/DCLM%2020%20The%20Dark%20Knight.mp4",
  "Watchmen": "https://archive.org/download/20260304_20260304_2348/DCLM%2021%20Watchmen.mp4",
  "Jonah Hex": "https://archive.org/download/20260304_20260304_2348/DCLM%2022%20Jonah%20Hex.mp4",
  "Green Lantern": "https://archive.org/download/20260304_20260304_2348/DCLM%2023%20Green%20Lantern.mp4",
  "Green Lantern (Extended Cut)": "https://archive.org/download/20260304_20260304_2348/DCLM%2024%20Green%20Lantern%20%28Extended%20Cut%29.mp4",
  "The Dark Knight Rises": "https://archive.org/download/20260304_20260304_2348/DCLM%2025%20The%20Dark%20Knight%20Rises.mp4",
  "Man of Steel": "https://archive.org/download/20260304_20260304_2348/DCLM%2026%20Man%20of%20Steel.mp4",
  "Batman V Superman Dawn of Justice": "https://archive.org/download/20260304_20260304_2348/DCLM%2027%20Batman%20V%20Superman%20Dawn%20of%20Justice.mp4",
  "Batman V Superman Dawn of Justice (Ultimate Edition)": "https://archive.org/download/20260304_20260304_2348/DCLM%2028%20Batman%20V%20Superman%20Dawn%20of%20Justice%20%28Ultimate%20Edition%29.mp4",
  "Suicide Squad": "https://archive.org/download/20260304_20260304_2348/DCLM%2029%20Suicide%20Squad.mp4",
  "Suicide Squad (Extended Cut)": "https://archive.org/download/20260304_20260304_2348/DCLM%2030%20Suicide%20Squad%20%28Extended%20Cut%29.mp4",
  "Wonder Woman (DCLM 31)": "https://archive.org/download/20260304_20260304_2348/DCLM%2031%20Wonder%20Woman.mp4",
  "Justice League": "https://archive.org/download/20260304_20260304_2348/DCLM%2032%20Justice%20League.mp4",
  "Zack Snyder's Justice League": "https://archive.org/download/20260304_20260304_2348/DCLM%2033%20Zack%20Snyder%27s%20Justice%20League.mp4",
  "Aquaman (DCLM 34)": "https://archive.org/download/20260304_20260304_2348/DCLM%2034%20Aquaman.mp4",
  "Shazam!": "https://archive.org/download/20260304_20260304_2348/DCLM%2035%20Shazam%21.mp4",
  "Joker": "https://archive.org/download/20260304_20260304_2348/DCLM%2036%20Joker.mp4",

"Premalu": "https://archive.org/download/mm-premalu-2024-malayalam-hdrip-1080p-hevc/%5BMM%5D%20Premalu%20%282024%29%20Malayalam%20HDRip%201080p%20HEVC%20.mp4",
"Salaar": "https://archive.org/download/salaar-2023-malayalam-hq-hdrip-1080p/Salaar%20%282023%29%20Malayalam%20HQ%20HDRip%20-%201080p.mp4",
"Ala Vaikunthapurramuloo": "https://archive.org/download/angu-vaikundapurathu-2020-malayalam-hdrip-fullyfilmie/Angu%20Vaikundapurathu%20%5B2020%5D%20Malayalam%20HDRip%20%40fullyfilmie.mp4",

"C.I.D. Moosa": "https://archive.org/download/c.-i.-d.-moosa.-2003.480p.-10bit.-dvd.-dd-5.1.x-265.-avk/C.I.D.Moosa.2003.480p.10bit.DVD.DD-5.1.x265.AVK.mp4",


"Lokah Chapter one: Chandra": "https://archive.org/download/ms-lokah-chapter-1-chandra-2025-malayalam-1080p-jhs-webd/%5BMS%5D%20Lokah%20Chapter%201%20Chandra%20%282025%29%20Malayalam%201080p%20JHS%20WEBD.mp4",
"2018": "https://archive.org/download/www.-5-movie-rulz.sb-2018-2023-1080p-malayalam-hq-hdrip-x-264-aac-2.5-gb-esub/2018.mp4",


  "Birds of Prey and the Fantabulous Emancipation of one Harley Quinn": "https://archive.org/download/20260304_20260304_2348/DCLM%2037%20Birds%20of%20Prey%20and%20the%20Fantabulous%20Emancipation%20of%20one%20Harley%20Quinn.mp4",
  "Captain America: The First Avenger|2011": "https://archive.org/download/captain.-america.-the.-first.-avenger.-2011.-remastered.-480p.-blu-ray.-hq.x-265/Captain.America.The.First.Avenger.2011.REMASTERED.480p.BluRay.HQ.x265.10bit.%289jaRocks.Com%29.mp4",
};



(() => {
  const $ = (id) => document.getElementById(id);
  let currentEmail = '';
  let activeFilter = 'all';
  let playerCleanup = null;
  let omdbResults = [];
  let omdbQuery = '';
  let omdbRequestToken = 0;
  let omdbSearchTimer = null;
  let omdbLoading = false;
  let featuredMovies = [];
  let featuredLoaded = false;
  let sliderIndex = 0;
  let sliderTimer = null;
  let sliderInitialized = false;
  let sliderTransitioning = false;
  let sliderTransitionFallback = null;

  let firebaseContentLoaded = false;

  async function loadFirebaseManagedContent() {
    if (firebaseContentLoaded) return;
    firebaseContentLoaded = true;

    if (!window.firebase || !firebase.apps || !firebase.apps.length) {
      console.warn('Firebase SDK is unavailable; using the local slider and trailer content.');
      return;
    }

    try {
      const firestore = firebase.firestore();
      const [sliderSnapshot, trailerSnapshot] = await Promise.all([
        firestore.collection('slider_images').get(),
        firestore.collection('trailers').get()
      ]);

      const remoteSliderUrls = sliderSnapshot.docs
        .map(doc => doc.data())
        .filter(item => item.active !== false && typeof item.image_url === 'string')
        .sort((a, b) => Number(a.order || 0) - Number(b.order || 0))
        .map(item => safeUrl(item.image_url))
        .filter(Boolean);

      if (remoteSliderUrls.length) {
        sliderImages = remoteSliderUrls;
      }

      const trailerEntries = trailerSnapshot.docs
        .map(doc => doc.data())
        .filter(item => item.active !== false && item.movie_name && item.youtube_url);

      if (trailerEntries.length) {
        const resolvedTrailers = await Promise.all(trailerEntries.map(async entry => {
          const trailerUrl = safeUrl(entry.youtube_url);
          if (!trailerUrl) return null;

          try {
            const lookupUrl = `https://www.omdbapi.com/?t=${encodeURIComponent(entry.movie_name)}&apikey=${encodeURIComponent(OMDB_API_KEY)}`;
            const response = await fetch(lookupUrl);
            const movie = await response.json();
            if (movie.Response === 'True') {
              return {
                title: movie.Title || entry.movie_name,
                year: movie.Year || '',
                releaseDate: movie.Year || 'Coming soon',
                poster: safeUrl(movie.Poster || ''),
                description: movie.Plot && movie.Plot !== 'N/A' ? movie.Plot : '',
                genre: movie.Genre && movie.Genre !== 'N/A' ? movie.Genre : '',
                rating: movie.imdbRating && movie.imdbRating !== 'N/A' ? movie.imdbRating : '',
                trailer: trailerUrl
              };
            }
          } catch (error) {
            console.warn('OMDb lookup failed for:', entry.movie_name, error);
          }

          // Keep the trailer available even if OMDb has no matching movie record.
          return {
            title: entry.movie_name,
            year: '',
            releaseDate: 'Coming soon',
            poster: '',
            description: '',
            trailer: trailerUrl
          };
        }));

        // The existing catalogue card requires a poster. Entries without an OMDb
        // poster are skipped rather than showing a broken poster image.
        upcomingMovies = resolvedTrailers.filter(item => item && safeUrl(item.poster));
      }
    } catch (error) {
      console.error('Could not load Weflix content from Firebase:', error);
      console.warn('Using the existing local slider and trailer content as fallback.');
    }
  }

  function initFeaturedSlider() {
    const track = $('sliderTrack');
    const slider = $('browseSlider');
    const dots = $('sliderDots');
    if (!track || !slider || !dots || sliderInitialized) return;
    const urls = sliderImages.map(safeUrl).filter(Boolean);
    if (!urls.length) { slider.hidden = true; return; }
    slider.hidden = false;

    const makeSlide = (url, index, clone = false) => {
      const slide = document.createElement('div');
      slide.className = 'slider-slide';
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-label', `Slide ${index + 1}`);
      if (clone) slide.setAttribute('aria-hidden', 'true');
      const img = document.createElement('img');
      img.src = url;
      img.alt = clone ? '' : `Featured slide ${index + 1}`;
      img.loading = 'eager';
      img.onerror = () => { slide.hidden = true; };
      slide.append(img);
      return slide;
    };

    track.replaceChildren();
    dots.replaceChildren();
    if (urls.length > 1) track.append(makeSlide(urls[urls.length - 1], urls.length - 1, true));
    urls.forEach((url, i) => track.append(makeSlide(url, i)));
    if (urls.length > 1) track.append(makeSlide(urls[0], 0, true));

    sliderInitialized = true;
    sliderIndex = urls.length > 1 ? 1 : 0;
    const dotButtons = urls.map((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot';
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => {
        if (urls.length < 2) return;
        if (sliderTransitionFallback) clearTimeout(sliderTransitionFallback);
        sliderTransitioning = false;
        sliderIndex = i + 1;
        moveToCurrent(true);
        updateDots();
        restartSliderTimer();
      });
      dots.append(dot);
      return dot;
    });

    const step = () => {
      const first = track.querySelector('.slider-slide');
      return first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap || 0) : 0;
    };
    const updateDots = () => {
      const active = urls.length > 1 ? (sliderIndex - 1 + urls.length) % urls.length : 0;
      dotButtons.forEach((dot, i) => dot.setAttribute('aria-current', i === active ? 'true' : 'false'));
    };
    function moveToCurrent(animate = true) {
      // Set an explicit transition so reduced-motion CSS cannot disable the carousel
      // and leave its transition state waiting forever.
      track.style.transition = animate ? 'transform 650ms cubic-bezier(.22,.61,.36,1)' : 'none';
      track.style.transform = `translate3d(${-step() * sliderIndex}px,0,0)`;
    }
    function finishTransition() {
      if (!sliderTransitioning) return;
      if (sliderTransitionFallback) clearTimeout(sliderTransitionFallback);
      sliderTransitionFallback = null;
      if (sliderIndex === urls.length + 1) sliderIndex = 1;
      else if (sliderIndex === 0) sliderIndex = urls.length;
      sliderTransitioning = false;
      moveToCurrent(false);
      updateDots();
    }
    function goNext() {
      if (urls.length < 2) return;
      // Recover safely if a browser misses transitionend or throttles animation.
      if (sliderTransitioning) finishTransition();
      sliderTransitioning = true;
      sliderIndex += 1;
      moveToCurrent(true);
      updateDots();
      if (sliderTransitionFallback) clearTimeout(sliderTransitionFallback);
      sliderTransitionFallback = window.setTimeout(finishTransition, 900);
    }

    track.addEventListener('transitionend', (event) => {
      if (event.target === track && event.propertyName === 'transform') finishTransition();
    });
    window.addEventListener('resize', () => {
      if (sliderTransitionFallback) clearTimeout(sliderTransitionFallback);
      sliderTransitionFallback = null;
      sliderTransitioning = false;
      moveToCurrent(false);
    });

    function startSliderTimer() {
      if (sliderTimer) clearInterval(sliderTimer);
      sliderTimer = null;
      if (urls.length > 1) sliderTimer = window.setInterval(goNext, 3000);
    }
    function restartSliderTimer() { startSliderTimer(); }

    // Keep cycling regardless of pointer hover. Browsers may throttle background tabs;
    // resume cleanly as soon as the page becomes visible again.
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        if (sliderTransitionFallback) clearTimeout(sliderTransitionFallback);
        sliderTransitionFallback = null;
        sliderTransitioning = false;
        moveToCurrent(false);
        startSliderTimer();
      }
    });
    window.addEventListener('pageshow', () => {
      sliderTransitioning = false;
      moveToCurrent(false);
      startSliderTimer();
    });

    moveToCurrent(false);
    updateDots();
    startSliderTimer();
  }

  const safeUrl = (value) => {
    try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; }
    catch { return ''; }
  };
  function youtubeEmbed(value) {
    const url = safeUrl(value); if (!url) return '';
    try {
      const u = new URL(url); let id = '';
      if (u.hostname === 'youtu.be' || u.hostname.endsWith('.youtu.be')) id = u.pathname.split('/').filter(Boolean)[0] || '';
      else if (u.hostname.includes('youtube.com')) id = u.searchParams.get('v') || (u.pathname.includes('/embed/') ? u.pathname.split('/embed/')[1].split('/')[0] : '');
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0` : '';
    } catch { return ''; }
  }
  function isDirectVideo(url) {
    try { return /\.(mp4|webm|ogg|mkv)(\?.*)?$/i.test(new URL(url).pathname); } catch { return false; }
  }
  function isArchiveEmbed(url) {
    try { const u = new URL(url); return u.hostname === 'archive.org' && u.pathname.startsWith('/embed/'); }
    catch { return false; }
  }
  function normalizeArchive(url) {
    try { const u = new URL(url); if (u.hostname === 'archive.org' && u.pathname.startsWith('/details/')) return `https://archive.org/embed/${u.pathname.split('/')[2]}`; }
    catch {} return url;
  }
  async function showBrowse(email) {
    currentEmail = email || currentEmail;
    $('landingPage').hidden = true; $('browsePage').hidden = false;
    $('welcomeEmail').textContent = currentEmail;
    await loadFirebaseManagedContent();
    initFeaturedSlider();
    renderCatalogue();
    loadFeaturedMovies();
    loadFeaturedSeries();
    window.scrollTo(0, 0);
  }
  function showLanding() { closePlayer(); $('browsePage').hidden = true; $('landingPage').hidden = false; window.scrollTo(0, 0); }
  $('emailForm').addEventListener('submit', (event) => {
    event.preventDefault(); const input = $('emailInput');
    if (!input.checkValidity()) { input.reportValidity(); return; }
    showBrowse(input.value.trim());
  });
  $('signInTop').addEventListener('click', () => { $('emailInput').focus(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  $('exitBtn').addEventListener('click', showLanding);
  $('homeLink').addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  // The old Browse Titles hero button has been removed; bind only if it exists.
  const browseNowButton = $('browseNow');
  if (browseNowButton) browseNowButton.addEventListener('click', () => $('moviesSection').scrollIntoView({ behavior: 'smooth' }));

  function createCard(item, kind) {
    const card = document.createElement('article'); card.className = 'title-card';
    const poster = document.createElement('div'); poster.className = 'poster';
    const posterUrl = safeUrl(item.poster || '');
    if (!posterUrl) return null;
    const img = document.createElement('img');
    img.src = posterUrl; img.alt = `${item.title} poster`; img.loading = 'lazy';
    img.onerror = () => card.remove();
    poster.append(img);
    const info = document.createElement('div'); info.className = 'card-info';
    const heading = document.createElement('h4'); heading.textContent = item.title || 'Untitled';
    const meta = document.createElement('p');
    meta.textContent = [item.year, item.releaseDate && item.releaseDate !== item.year ? `Released ${item.releaseDate}` : '', item.genre, item.rating && item.rating !== 'N/A' ? `IMDb ${item.rating}` : ''].filter(Boolean).join(' · ') || (kind === 'upcoming' ? (item.releaseDate || 'Coming soon') : kind);
    const description = document.createElement('p'); description.className = 'card-description'; description.textContent = item.description || '';
    const actions = document.createElement('div'); actions.className = 'card-actions';
    const mainButton = document.createElement('button');
    if (kind === 'series') {
      mainButton.textContent = 'View Episodes'; mainButton.addEventListener('click', () => openSeries(item));
    } else if (kind === 'upcoming') {
      mainButton.textContent = '▶ Trailer'; mainButton.disabled = !safeUrl(item.trailer);
      mainButton.addEventListener('click', () => openPlayer({ ...item, video: item.trailer }, 'trailer'));
    } else {
      mainButton.textContent = '▶ Play';
      mainButton.addEventListener('click', () => {
        if (safeUrl(item.video)) openPlayer(item, 'movie');
        else openUnderConstruction(item);
      });
    }
    actions.append(mainButton);
    // Movie trailers are optional. Add a trailer URL to show the extra button.
    if (kind === 'movie' && safeUrl(item.trailer)) {
      const trailer = document.createElement('button'); trailer.className = 'secondary'; trailer.textContent = 'Trailer';
      trailer.addEventListener('click', () => openPlayer({ ...item, video: item.trailer }, 'trailer')); actions.append(trailer);
    }
    info.append(heading, meta); if (description.textContent) info.append(description); info.append(actions);
    card.append(poster, info); return card;
  }
  function normalizeMovieTitle(value) {
    return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  // Keep feature-length movies and series with real poster artwork only.
  // Exclude documentaries, shorts, recap/summary clips and stand-up specials.
  function isExcludedContent(item) {
    const type = String(item.type || item.Type || item.kind || '').toLowerCase();
    const genres = String(item.genre || item.genres || item.Genre || '').toLowerCase();
    const category = String(item.category || item.contentType || '').toLowerCase();
    const title = String(item.title || item.Title || '').toLowerCase();
    const poster = String(item.poster || item.Poster || '').trim();
    const shortOrClipTitle = /\b(shorts?|short film|short movie|in \d+ seconds|\d+[- ]minute recap|recap|explained|story of .{0,40}|behind the scenes|making of)\b/i.test(title);
    const specialTitle = /\b(stand[- ]?up|comedy special|bonus feature|deleted scenes|blooper|trailer|teaser)\b/i.test(title);
    const genreParts = genres.split(/[·,;]/).map(part => part.trim());
    return !poster || poster.toLowerCase() === 'n/a' ||
      type === 'short' || type.includes('short film') ||
      category.includes('short') || category.includes('documentary') ||
      genreParts.includes('documentary') || genreParts.includes('short') ||
      /(^|\W)documentary($|\W)/.test(genres) ||
      shortOrClipTitle || specialTitle;
  }

  function getManualMovieFor(apiMovie) {
    const title = normalizeMovieTitle(apiMovie.title);
    const year = String(apiMovie.year || '').slice(0, 4);
    return movies.find(item =>
      normalizeMovieTitle(item.title) === title &&
      (!year || !item.year || String(item.year).slice(0, 4) === year)
    );
  }

  async function searchOmdb(query, requestToken) {
    const endpoint = new URL('https://www.omdbapi.com/');
    endpoint.searchParams.set('apikey', OMDB_API_KEY);
    endpoint.searchParams.set('s', query);
    endpoint.searchParams.set('type', 'movie');
    endpoint.searchParams.set('page', '1');

    try {
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error(`OMDb request failed (${response.status})`);
      const searchData = await response.json();
      if (requestToken !== omdbRequestToken) return;
      if (searchData.Response !== 'True' || !Array.isArray(searchData.Search)) {
        omdbResults = [];
        omdbLoading = false;
        renderCatalogue();
        return;
      }

      // OMDb's search endpoint returns basic fields only. Fetch full details
      // for each result so posters, plot, genre and IMDb rating are available.
      const detailRequests = searchData.Search.slice(0, 10).map(async result => {
        const detailUrl = new URL('https://www.omdbapi.com/');
        detailUrl.searchParams.set('apikey', OMDB_API_KEY);
        detailUrl.searchParams.set('i', result.imdbID);
        detailUrl.searchParams.set('plot', 'short');
        const detailResponse = await fetch(detailUrl);
        if (!detailResponse.ok) return result;
        const detail = await detailResponse.json();
        return detail.Response === 'True' ? detail : result;
      });
      const details = await Promise.all(detailRequests);
      if (requestToken !== omdbRequestToken) return;

      omdbResults = details
        .filter(detail => {
          const runtimeMinutes = Number.parseInt(String(detail.Runtime || '').match(/\d+/)?.[0] || '0', 10);
          return detail.Type === 'movie' && !isExcludedContent(detail) && runtimeMinutes >= 60 &&
            detail.Poster && detail.Poster !== 'N/A';
        })
        .map(detail => {
        const mapped = {
          type: detail.Type || 'movie',
          id: `omdb-${detail.imdbID}`,
          imdbID: detail.imdbID,
          title: detail.Title || 'Untitled',
          year: detail.Year || '',
          releaseDate: detail.Released && detail.Released !== 'N/A' ? detail.Released : '',
          genre: detail.Genre && detail.Genre !== 'N/A' ? detail.Genre : '',
          rating: detail.imdbRating && detail.imdbRating !== 'N/A' ? detail.imdbRating : '',
          poster: detail.Poster && detail.Poster !== 'N/A' ? detail.Poster : '',
          description: detail.Plot && detail.Plot !== 'N/A' ? detail.Plot : '',
          runtime: detail.Runtime && detail.Runtime !== 'N/A' ? detail.Runtime : '',
          director: detail.Director && detail.Director !== 'N/A' ? detail.Director : '',
          actors: detail.Actors && detail.Actors !== 'N/A' ? detail.Actors : '',
          video: ''
        };
        const manualMatch = getManualMovieFor(mapped);
        const titleYearKey = `${mapped.title}|${String(mapped.year).slice(0, 4)}`;
        const titleKey = mapped.title;
        const normalizedTitleKey = normalizeMovieTitle(mapped.title);
        mapped.video = (manualMatch && manualMatch.video) || movieLinks[mapped.imdbID] || movieLinks[titleYearKey] || movieLinks[titleKey] ||
          Object.entries(movieLinks).find(([key]) => normalizeMovieTitle(key) === normalizedTitleKey)?.[1] || '';
        if (!mapped.description) {
          mapped.description = [mapped.runtime, mapped.director && `Director: ${mapped.director}`, mapped.actors && `Cast: ${mapped.actors}`]
            .filter(Boolean).join(' · ');
        }
        return mapped;
      });
      omdbLoading = false;
      renderCatalogue();
    } catch (error) {
      if (requestToken !== omdbRequestToken) return;
      omdbResults = [];
      omdbLoading = false;
      console.warn('OMDb search error:', error);
      renderCatalogue('Could not load movie search results. Please try again.');
    }
  }

  function scheduleOmdbSearch(query) {
    clearTimeout(omdbSearchTimer);
    const requestToken = ++omdbRequestToken;
    omdbQuery = query;
    omdbResults = [];
    if (query.length < 2) {
      omdbLoading = false;
      renderCatalogue();
      return;
    }
    omdbLoading = true;
    renderCatalogue();
    omdbSearchTimer = setTimeout(() => searchOmdb(query, requestToken), 350);
  }

  // Six high-rated, widely watched feature films. OMDb supplies the real metadata/posters.
  const FEATURED_IMDB_IDS = [
    'tt4154756', // Avengers: Infinity War
    'tt1375666', // Inception
    'tt0816692', // Interstellar
    'tt0468569', // The Dark Knight
    'tt6751668', // Parasite (Korean)
    'tt9362722'  // Spider-Man: Across the Spider-Verse
  ];
  const FEATURED_SERIES_IMDB_IDS = [
    'tt0944947', // Game of Thrones
    'tt0903747', // Breaking Bad
    'tt6468322', // Money Heist
    'tt10919420', // Squid Game
    'tt5753856'  // Dark
  ];
  let featuredSeries = [];
  let featuredSeriesLoaded = false;

  async function loadFeaturedMovies() {
    if (featuredLoaded) return;
    featuredLoaded = true;
    const results = await Promise.all(FEATURED_IMDB_IDS.map(async imdbID => {
      try {
        const url = new URL('https://www.omdbapi.com/');
        url.searchParams.set('apikey', OMDB_API_KEY);
        url.searchParams.set('i', imdbID);
        url.searchParams.set('plot', 'short');
        const response = await fetch(url);
        if (!response.ok) return null;
        const item = await response.json();
        if (item.Response !== 'True') return null;
        return {
          type: 'movie', id: `featured-${imdbID}`, imdbID,
          title: item.Title || '', year: item.Year || '',
          genre: item.Genre && item.Genre !== 'N/A' ? item.Genre : '',
          rating: item.imdbRating && item.imdbRating !== 'N/A' ? item.imdbRating : '',
          poster: item.Poster && item.Poster !== 'N/A' ? item.Poster : '',
          description: item.Plot && item.Plot !== 'N/A' ? item.Plot : '',
          video: movieLinks[imdbID] || movieLinks[item.Title || ''] ||
            movieLinks[`${item.Title || ''}|${String(item.Year || '').slice(0, 4)}`] || ''
        };
      } catch (_) { return null; }
    }));
    featuredMovies = results.filter(item => item && !isExcludedContent(item) && safeUrl(item.poster));
    renderCatalogue();
  }

  async function loadFeaturedSeries() {
    if (featuredSeriesLoaded) return;
    featuredSeriesLoaded = true;
    const results = await Promise.all(FEATURED_SERIES_IMDB_IDS.map(async imdbID => {
      try {
        const url = new URL('https://www.omdbapi.com/');
        url.searchParams.set('apikey', OMDB_API_KEY);
        url.searchParams.set('i', imdbID);
        url.searchParams.set('type', 'series');
        url.searchParams.set('plot', 'short');
        const response = await fetch(url);
        if (!response.ok) return null;
        const item = await response.json();
        if (item.Response !== 'True' || item.Type !== 'series' || !item.Poster || item.Poster === 'N/A') return null;
        const seasonCount = Math.min( Number.parseInt(item.totalSeasons, 10) || 1, 12 );
        return {
          id: `omdb-series-${imdbID}`, imdbID, type: 'series', title: item.Title || '',
          year: item.Year || '', rating: item.imdbRating && item.imdbRating !== 'N/A' ? item.imdbRating : '',
          genre: item.Genre && item.Genre !== 'N/A' ? item.Genre : '',
          poster: item.Poster, description: item.Plot && item.Plot !== 'N/A' ? item.Plot : '',
          seasons: Array.from({ length: seasonCount }, (_, index) => ({ season: index + 1, episodes: [] }))
        };
      } catch (_) { return null; }
    }));
    featuredSeries = results.filter(item => item && !isExcludedContent(item) && safeUrl(item.poster));
    renderCatalogue();
  }

  function renderCatalogue(messageOverride = '') {
    const query = $('searchInput').value.trim().toLowerCase();
    const matches = (item) => `${item.title || ''} ${item.description || ''} ${item.genre || ''}`.toLowerCase().includes(query);
    let movieItems = query.length === 0 || activeFilter === 'Series' ? [] : movies.filter(item => !isExcludedContent(item) && matches(item));
    const allSeries = [...series, ...featuredSeries.filter(apiItem => !series.some(local => normalizeMovieTitle(local.title) === normalizeMovieTitle(apiItem.title)))];
    const seriesItems = activeFilter === 'Movie' ? [] : allSeries.filter(item => !isExcludedContent(item) && matches(item));
    // Keep the Upcoming Movies row visible on the home page (All/Movies filters).
    // Upcoming titles are manually curated and should not be removed by the
    // documentary/short-film filter used for OMDb search results.
    const upcomingItems = activeFilter === 'Series' ? [] : (query.length === 0
      ? upcomingMovies.filter(item => safeUrl(item.poster))
      : upcomingMovies.filter(item => matches(item) && safeUrl(item.poster)));

    if (activeFilter !== 'Series' && query.length >= 2 && omdbQuery === query) {
      const apiItems = omdbResults.filter(item => !isExcludedContent(item) && safeUrl(item.poster || ''));
      const apiKeys = new Set(apiItems.map(item => `${normalizeMovieTitle(item.title)}|${String(item.year).slice(0, 4)}`));
      const localOnly = movieItems.filter(item => !apiKeys.has(`${normalizeMovieTitle(item.title)}|${String(item.year || '').slice(0, 4)}`));
      movieItems = [...apiItems, ...localOnly];
    }

    const featuredItems = query.length === 0 && activeFilter !== 'Series' ? featuredMovies.slice(0, 6) : [];
    $('featuredMoviesGrid').replaceChildren(...featuredItems.map(item => createCard(item, 'movie')).filter(Boolean));
    $('featuredMoviesSection').hidden = featuredItems.length === 0;
    $('moviesGrid').replaceChildren(...movieItems.map(item => createCard(item, 'movie')).filter(Boolean));
    $('seriesGrid').replaceChildren(...seriesItems.map(item => createCard(item, 'series')).filter(Boolean));
    $('upcomingGrid').replaceChildren(...upcomingItems.map(item => createCard(item, 'upcoming')).filter(Boolean));
    $('moviesSection').hidden = movieItems.length === 0;
    $('seriesSection').hidden = seriesItems.length === 0;
    $('upcomingSection').hidden = activeFilter === 'Series' || (query.length > 0 && upcomingItems.length === 0);
    const hasResults = featuredItems.length + movieItems.length + seriesItems.length + upcomingItems.length > 0;
    $('emptyLibrary').hidden = hasResults || omdbLoading;
    if (omdbLoading) {
      $('emptyLibrary').hidden = false;
      $('emptyLibrary').textContent = 'Searching movies...';
    } else if (messageOverride && !hasResults) {
      $('emptyLibrary').hidden = false;
      $('emptyLibrary').textContent = messageOverride;
    } else if (!hasResults) {
      $('emptyLibrary').textContent = query.length >= 2 ? 'No movies found. Try another title.' : 'No titles are listed yet. Add your titles in the data sections in app.js.';
    } else {
      $('emptyLibrary').textContent = '';
    }
  }
  document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn)); renderCatalogue();
  }));
  $('searchInput').addEventListener('input', () => {
    const query = $('searchInput').value.trim().toLowerCase();
    scheduleOmdbSearch(query);
  });

  // Supports both the current format (seasons/episodes) and the older
  // format already used in this file (data/name/eps).
  function getSeriesSeasons(item) {
    if (Array.isArray(item.seasons)) {
      return item.seasons.map((season, index) => ({
        label: season.label || `Season ${season.season ?? index + 1}`,
        episodes: (season.episodes || []).filter(Boolean).map(episode =>
          Array.isArray(episode)
            ? { title: episode[0], duration: episode[1], video: episode[2] }
            : episode
        )
      }));
    }

    if (Array.isArray(item.data)) {
      return item.data.map((season, index) => ({
        label: season.name || `Season ${index + 1}`,
        episodes: (season.episodes || season.eps || []).filter(Boolean).map(episode =>
          Array.isArray(episode)
            ? { title: episode[0], duration: episode[1], video: episode[2] }
            : episode
        )
      }));
    }

    return [];
  }

  function openSeries(item) {
    $('seriesTitle').textContent = item.title || 'Series';
    $('seriesDescription').textContent = item.description || '';
    const picker = $('seasonPicker');
    const list = $('episodeList');
    picker.replaceChildren();
    list.replaceChildren();

    const seasons = getSeriesSeasons(item);
    if (!seasons.length) {
      const p = document.createElement('p');
      p.textContent = 'Episodes will be added soon.';
      list.append(p);
    }

    seasons.forEach((season, index) => {
      const button = document.createElement('button');
      button.className = `season-btn${index === 0 ? ' active' : ''}`;
      button.textContent = season.label;
      button.addEventListener('click', () => {
        picker.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === button));
        renderEpisodes(season, item);
      });
      picker.append(button);
    });

    if (seasons.length) renderEpisodes(seasons[0], item);
    $('seriesDialog').showModal();
  }

  function renderEpisodes(season, seriesItem) {
    const list = $('episodeList');
    list.replaceChildren();

    (season.episodes || []).filter(Boolean).forEach((episode, index) => {
      const row = document.createElement('div');
      row.className = 'episode-row';

      const copy = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = episode.title || `Episode ${index + 1}`;
      const desc = document.createElement('p');
      desc.textContent = episode.description || episode.duration || '';
      copy.append(title);
      if (desc.textContent) copy.append(desc);

      const play = document.createElement('button');
      play.className = 'btn btn-get-started';
      play.textContent = '▶ Play';
      play.disabled = !safeUrl(episode.video);
      play.addEventListener('click', () => {
        $('seriesDialog').close();
        openPlayer({
          title: `${seriesItem.title} — ${title.textContent}`,
          video: episode.video,
          description: episode.description || seriesItem.description
        }, 'episode');
      });

      row.append(copy, play);
      list.append(row);
    });

    if (!list.children.length) {
      const p = document.createElement('p');
      p.textContent = 'No episodes listed for this season.';
      list.append(p);
    }
  }

  function formatTime(value) {
    if (!Number.isFinite(value)) return '00:00';
    const seconds = Math.max(0, Math.floor(value));
    const hours = Math.floor(seconds / 3600), minutes = Math.floor((seconds % 3600) / 60), secs = seconds % 60;
    return `${hours ? `${String(hours).padStart(2, '0')}:` : ''}${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  function buildOldStylePlayer(url, title) {
    const stage = $('playerStage');
    const video = document.createElement('video');
    video.className = 'stream-video'; video.src = url;
    video.playsInline = true; video.preload = 'metadata'; video.autoplay = true;
    video.setAttribute('aria-label', title);
    video.setAttribute('webkit-playsinline', '');

    const controls = document.createElement('div'); controls.className = 'custom-controls';
    const makeButton = (label, aria, handler) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
      b.setAttribute('aria-label', aria);
      b.addEventListener('click', e => { e.stopPropagation(); handler(); showControls(); });
      return b;
    };
    const play = makeButton('Ⅱ', 'Play or pause', () => video.paused ? video.play().catch(showError) : video.pause());
    const back = makeButton('↶ 10s', 'Go back 10 seconds', () => {
      if (Number.isFinite(video.duration)) video.currentTime = Math.max(0, video.currentTime - 10);
    });
    const seek = document.createElement('input'); seek.className = 'seek-bar'; seek.type = 'range';
    seek.min = '0'; seek.max = '1000'; seek.value = '0'; seek.setAttribute('aria-label', 'Video progress');
    const time = document.createElement('span'); time.className = 'video-time'; time.textContent = '00:00 / 00:00';
    const speed = document.createElement('select'); speed.className = 'player-speed'; speed.setAttribute('aria-label', 'Playback speed');
    [['0.5','0.5×'],['0.75','0.75×'],['1','1×'],['1.25','1.25×'],['1.5','1.5×'],['2','2×']].forEach(([v,label]) => {
      const option = document.createElement('option'); option.value = v; option.textContent = label;
      if (v === '1') option.selected = true; speed.append(option);
    });
    speed.addEventListener('change', () => { video.playbackRate = Number(speed.value); showControls(); });
    const fullscreen = makeButton('⛶', 'Toggle fullscreen', async () => {
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        } else if (stage.requestFullscreen) {
          await stage.requestFullscreen();
        } else if (video.webkitEnterFullscreen) { video.webkitEnterFullscreen(); }
      } catch (_) { /* Fullscreen may be blocked by the browser/device. */ }
    });
    controls.append(play, back, seek, time, speed, fullscreen);

    let hideTimer = null, lastTapAt = 0, lastTapX = 0;
    function showControls() {
      controls.classList.add('visible'); stage.classList.add('controls-visible');
      clearTimeout(hideTimer);
      if (!video.paused) hideTimer = setTimeout(() => {
        controls.classList.remove('visible'); stage.classList.remove('controls-visible');
      }, 2800);
    }
    function showError() {
      controls.classList.add('visible'); stage.classList.add('controls-visible');
      if (!stage.querySelector('.player-error')) {
        const error = document.createElement('div'); error.className = 'player-error';
        error.setAttribute('role', 'alert');
        error.textContent = 'This video could not be played. Check the video URL and format, then try a browser-compatible MP4 or WebM source.';
        const retry = document.createElement('button'); retry.type = 'button'; retry.textContent = 'Retry';
        retry.addEventListener('click', () => { error.remove(); video.load(); video.play().catch(showError); });
        error.append(document.createElement('br'), retry); stage.append(error);
      }
    }
    function togglePlayback() { if (video.paused) video.play().catch(showError); else video.pause(); showControls(); }

    video.addEventListener('click', togglePlayback);
    stage.addEventListener('pointermove', showControls);
    stage.addEventListener('pointerdown', e => { if (e.target === video || e.target === stage) showControls(); });
    // Touch: tap shows/hides controls; a quick double-tap on the left seeks back 10 seconds.
    stage.addEventListener('touchend', e => {
      if (e.target.closest('.custom-controls')) return;
      const now = Date.now(), x = e.changedTouches[0]?.clientX ?? 0;
      if (now - lastTapAt < 320 && Math.abs(x - lastTapX) < 70) {
        const rect = stage.getBoundingClientRect();
        if (x < rect.left + rect.width * 0.45 && Number.isFinite(video.duration)) {
          video.currentTime = Math.max(0, video.currentTime - 10);
          const toast = document.createElement('div'); toast.className = 'player-toast'; toast.textContent = '−10 seconds';
          stage.append(toast); setTimeout(() => toast.remove(), 650);
        } else togglePlayback();
        lastTapAt = 0;
      } else { lastTapAt = now; lastTapX = x; showControls(); }
    }, { passive: true });

    video.addEventListener('play', () => { play.textContent = 'Ⅱ'; showControls(); });
    video.addEventListener('pause', () => {
      play.textContent = '▶'; controls.classList.add('visible'); stage.classList.add('controls-visible'); clearTimeout(hideTimer);
    });
    video.addEventListener('loadedmetadata', () => { time.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`; });
    video.addEventListener('timeupdate', () => {
      if (Number.isFinite(video.duration) && video.duration > 0) seek.value = String(Math.round(video.currentTime / video.duration * 1000));
      time.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
    });
    seek.addEventListener('input', () => {
      if (Number.isFinite(video.duration)) video.currentTime = Number(seek.value) / 1000 * video.duration;
      showControls();
    });
    video.addEventListener('ended', () => { controls.classList.add('visible'); stage.classList.add('controls-visible'); clearTimeout(hideTimer); });
    video.addEventListener('error', showError);

    const onKeyDown = e => {
      if (!$('playerDialog').open || e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target;
      if (target && (['INPUT','TEXTAREA','SELECT'].includes(target.tagName) || target.isContentEditable)) return;
      if (e.code === 'Space' || e.key.toLowerCase() === 'k') { e.preventDefault(); togglePlayback(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); if (Number.isFinite(video.duration)) video.currentTime = Math.max(0, video.currentTime - 10); showControls(); }
      else if (e.key.toLowerCase() === 'f') { e.preventDefault(); fullscreen.click(); }
      else if (e.key === 'Escape' && document.fullscreenElement) document.exitFullscreen?.();
    };
    document.addEventListener('keydown', onKeyDown);
    stage.append(video, controls);
    playerCleanup = () => {
      clearTimeout(hideTimer); document.removeEventListener('keydown', onKeyDown);
      video.pause(); video.removeAttribute('src'); video.load();
    };
    video.play().catch(() => showControls());
  }
  function openUnderConstruction(item) {
    closePlayer();
    $('playerTitle').textContent = item.title || 'Movie';
    $('playerDescription').textContent = item.description || '';
    const stage = $('playerStage');
    stage.replaceChildren();
    stage.classList.remove('controls-visible');
    const message = document.createElement('div');
    message.className = 'under-construction';
    const icon = document.createElement('div');
    icon.className = 'under-construction-icon';
    icon.textContent = '🚧';
    const heading = document.createElement('h3');
    heading.textContent = 'UNDER CONSTRUCTION';
    const copy = document.createElement('p');
    copy.textContent = 'This movie is not available to stream yet. Please check back later.';
    message.append(icon, heading, copy);
    stage.append(message);
    $('playerDialog').showModal();
  }

  function openPlayer(item, mode) {
    closePlayer();
    const url = safeUrl(item.video || ''); if (!url) return;
    $('playerTitle').textContent = `${item.title || 'Now Playing'}${mode === 'trailer' ? ' — Trailer' : ''}`;
    $('playerDescription').textContent = item.description || '';
    const stage = $('playerStage'); stage.replaceChildren(); stage.classList.remove('controls-visible');
    const yt = youtubeEmbed(url); const normalized = normalizeArchive(url);
    if (yt) {
      const frame = document.createElement('iframe'); frame.src = yt; frame.title = item.title || 'Video';
      frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share'; frame.allowFullscreen = true;stage.append(frame);
    } else if (isDirectVideo(url)) {
      buildOldStylePlayer(url, item.title || 'Video');
    } else if (isArchiveEmbed(normalized)) {
      const frame = document.createElement('iframe'); frame.src = normalized; frame.title = item.title || 'Internet Archive video';
      frame.allow = 'autoplay; fullscreen; picture-in-picture'; frame.allowFullscreen = true; stage.append(frame);
    } else {
      const frame = document.createElement('iframe'); frame.src = url; frame.title = item.title || 'Video';
      frame.allow = 'autoplay; fullscreen; picture-in-picture'; frame.allowFullscreen = true; stage.append(frame);
    }
    $('playerDialog').showModal();
  }
  function closePlayer() {
    if (playerCleanup) { playerCleanup(); playerCleanup = null; }
    if ($('playerStage')) $('playerStage').replaceChildren();
  }
  document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => $(btn.dataset.close).close()));
  ['seriesDialog', 'playerDialog'].forEach(id => $(id).addEventListener('click', e => { if (e.target === $(id)) $(id).close(); }));
  $('playerDialog').addEventListener('close', closePlayer);

  // Weflix PWA install prompt: never show inside an installed app.
  let deferredInstallPrompt = null;
  const installBanner = $('installBanner');
  const installButton = $('installButton');
  const installClose = $('installClose');
  const isAppInstalled = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.navigator.standalone === true;
  const wasInstallHintDismissed = () => {
    try { return localStorage.getItem('weflix-install-dismissed') === '1'; }
    catch (_) { return false; }
  };
  const showInstallBanner = () => {
    if (installBanner && !isAppInstalled() && !wasInstallHintDismissed()) {
      installBanner.hidden = false;
    }
  };
  const hideInstallBanner = () => {
    if (installBanner) installBanner.hidden = true;
  };

  window.addEventListener('beforeinstallprompt', event => {
    if (isAppInstalled()) return;
    event.preventDefault();
    deferredInstallPrompt = event;
    showInstallBanner();
  });

  window.addEventListener('load', () => {
    if (!isAppInstalled()) window.setTimeout(showInstallBanner, 1800);
  });

  if (installButton) installButton.addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try { await deferredInstallPrompt.userChoice; } catch (_) {}
      deferredInstallPrompt = null;
      hideInstallBanner();
      return;
    }
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isLocalFile = location.protocol === 'file:';
    const message = isLocalFile
      ? 'To install Weflix, first upload it to an HTTPS website. Opening index.html directly from your computer does not support PWA installation.'
      : isIOS
        ? 'To add Weflix: tap Share in Safari, then choose “Add to Home Screen”.'
        : 'To install Weflix: open the browser menu (⋮) and choose “Install app” or “Add to Home screen”. If that option is missing, open the site using its HTTPS address in Chrome.';
    window.alert(message);
  });

  if (installClose) installClose.addEventListener('click', () => {
    hideInstallBanner();
    try { localStorage.setItem('weflix-install-dismissed', '1'); } catch (_) {}
  });

  window.addEventListener('appinstalled', () => {
    hideInstallBanner();
    deferredInstallPrompt = null;
    try { localStorage.setItem('weflix-install-dismissed', '1'); } catch (_) {}
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Service worker registration failed:', error)));
  }

})();
