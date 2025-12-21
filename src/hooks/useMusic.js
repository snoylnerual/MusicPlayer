import { useState } from "react";


const songs = [
    {
        id: 1,
        title: "Memphis Trap Wave",
        artist: "Memphis Trap",
        url: "/songs/memphis-trap-wav-349366.wav",
        duration: "2:59",
    },
    {
        id: 2,
        title: "Tokyo Rain Serenade",
        artist: "Archer Sounds",
        url: "/songs/tokyo-rain-serenade-archer-sounds-321180.wav",
        duration: "4:00",
    },
];


export const useMusic = () => {
    const [allSongs, setAllSongs] = useState(songs);
    const [currentTrack, setCurrentTrack] = useState(null);
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

    const handlePlaySong = (song, index) => {
        setCurrentTrack(song);
        setCurrentTrackIndex(index);
    }

    return { allSongs, handlePlaySong };
};