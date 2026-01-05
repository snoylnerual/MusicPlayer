import { createContext, useContext, useState } from "react";

const MusicContext = createContext();

const songs = [
    {
        id: 1,
        title: "Memphis Trap Wave",
        artist: "Memphis Trap",
        url: "/songs/memphis-trap-wav-349366.mp3",
        duration: "2:59",
    },
    {
        id: 2,
        title: "Tokyo Rain Serenade",
        artist: "Archer Sounds",
        url: "/songs/tokyo-rain-serenade-archer-sounds-321180.mp3",
        duration: "4:00",
    },
];

export const MusicProvider = ({children}) => {

    const [allSongs, setAllSongs] = useState(songs);
    const [currentTrack, setCurrentTrack] = useState(songs[0]);
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(1);
    const [playlists, setPlaylists] = useState([]);

    const handlePlaySong = (song, index) => {
        setCurrentTrack(song);
        setCurrentTrackIndex(index);
        setIsPlaying(false);
        
    };

    const nextTrack = () => {
        setCurrentTrackIndex((prev) => {
            const nextIndex = (prev + 1) % allSongs.length;
            setCurrentTrack(allSongs[nextIndex]);
            return nextIndex;
        });
        setIsPlaying(false);
    };

    const prevTrack = () => {
        setCurrentTrackIndex((prev) => {
            const prevIndex = prev === 0 ? allSongs.length-1 : prev - 1;
            setCurrentTrack(allSongs[prevIndex]);
            return prevIndex;
        });
    };

    const formatTime = (time) => {
        if (time == undefined || isNaN(time)) return "0:00";

        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);

        return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    };

    const createPlaylist = (name) => {
        const newPlaylist = {
            id: Date.now(),
            name,
            songs: [],
        };

        setPlaylists((prev) => [...prev, newPlaylist]);
    };

    const play = () => {setIsPlaying(true)};
    const pause = () => {setIsPlaying(false)};

    return <MusicContext.Provider value = {{ 
        allSongs, 
        handlePlaySong, 
        currentTrackIndex, 
        currentTrack, 
        setCurrentTime, 
        currentTime,
        formatTime,
        duration,
        setDuration,
        nextTrack,
        prevTrack,
        play,
        pause,
        isPlaying,
        volume,
        setVolume,
        createPlaylist,
        playlists,
    }}>
        {children}
    </MusicContext.Provider>;
};

export const useMusic = () => {
  const contextValue = useContext(MusicContext);
  if (!contextValue) {
    throw new Error("useMusic must be used inside of MusicProvider");
  }

  return contextValue;
};