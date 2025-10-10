import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Calendar, Clock } from 'lucide-react';
import { mockPodcastEpisodes } from '../mock';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Podcast = () => {
  const [episodes] = useState(mockPodcastEpisodes);
  const [currentEpisode, setCurrentEpisode] = useState(episodes[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    const seekTime = (e.target.value / 100) * duration;
    audio.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  const handleVolumeChange = (e) => {
    const audio = audioRef.current;
    audio.volume = e.target.value / 100;
  };

  const selectEpisode = (episode) => {
    setCurrentEpisode(episode);
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="pb-16 px-6 md:px-20" style={{ paddingTop: '180px' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                <span className="text-cyan-400">Canada Cafe</span> Podcast
              </h1>
              <p className="text-xl text-white/85 leading-relaxed mb-8">
                Join us for engaging conversations with industry leaders, creative minds, and fascinating individuals. 
                Each episode explores unique stories, insights, and experiences that inspire and inform.
              </p>
              <div className="flex gap-4">
                <div className="px-6 py-4 bg-white/5 border border-white/20">
                  <p className="text-3xl font-bold text-cyan-400">{episodes.length}+</p>
                  <p className="text-white/70">Episodes</p>
                </div>
                <div className="px-6 py-4 bg-white/5 border border-white/20">
                  <p className="text-3xl font-bold text-cyan-400">1</p>
                  <p className="text-white/70">Season</p>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://customer-assets.emergentagent.com/job_ba49e502-e040-4bc8-9329-e16b96d2d052/artifacts/im7ly43k_Canada%20Cafe%20Podcast%20Logo.png"
                alt="Canada Cafe Podcast"
                className="w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Audio Player */}
      <section className="py-12 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center mb-6">
              <div className="lg:col-span-1">
                <img 
                  src={currentEpisode.thumbnail}
                  alt={currentEpisode.title}
                  className="w-full aspect-square object-cover"
                />
              </div>
              <div className="lg:col-span-2">
                <div className="inline-block px-3 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-sm mb-3">
                  NOW PLAYING
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{currentEpisode.title}</h2>
                <p className="text-white/70 mb-4">Season {currentEpisode.season}, Episode {currentEpisode.episode}</p>
                <p className="text-white/85 leading-relaxed">{currentEpisode.description}</p>
              </div>
            </div>

            {/* Player Controls */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-white/70 text-sm min-w-[40px]">{formatTime(currentTime)}</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={handleSeek}
                  className="flex-1 h-2 bg-white/20 appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #00FFD1 0%, #00FFD1 ${progress}%, rgba(255,255,255,0.2) ${progress}%, rgba(255,255,255,0.2) 100%)`
                  }}
                />
                <span className="text-white/70 text-sm min-w-[40px] text-right">{formatTime(duration)}</span>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={togglePlayPause}
                  className="btn-primary"
                >
                  {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                  {isPlaying ? 'Pause' : 'Play'}
                </button>

                <div className="flex items-center gap-3">
                  <Volume2 className="text-white/70" size={20} />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    defaultValue="100"
                    onChange={handleVolumeChange}
                    className="w-24 h-2 bg-white/20 appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <audio ref={audioRef} src={currentEpisode.audioUrl} />
          </div>
        </div>
      </section>

      {/* Episodes List */}
      <section className="py-12 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">All Episodes</h2>
          <div className="space-y-4">
            {episodes.map((episode) => (
              <div
                key={episode.id}
                onClick={() => selectEpisode(episode)}
                className={`grid grid-cols-1 md:grid-cols-4 gap-6 p-6 border cursor-pointer transition-all duration-400 ${
                  currentEpisode.id === episode.id
                    ? 'bg-cyan-400/10 border-cyan-400'
                    : 'bg-white/5 border-white/10 hover:border-cyan-400/50'
                }`}
              >
                <div className="md:col-span-1">
                  <img 
                    src={episode.thumbnail}
                    alt={episode.title}
                    className="w-full aspect-square object-cover"
                  />
                </div>
                <div className="md:col-span-3">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">{episode.title}</h3>
                      <p className="text-cyan-400 text-sm">Season {episode.season}, Episode {episode.episode}</p>
                    </div>
                    {currentEpisode.id === episode.id && (
                      <div className="px-3 py-1 bg-cyan-400 text-black text-xs font-semibold">
                        PLAYING
                      </div>
                    )}
                  </div>
                  <p className="text-white/70 mb-4 leading-relaxed">{episode.description}</p>
                  <div className="flex items-center gap-4 text-white/60 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{new Date(episode.publishedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} />
                      <span>{episode.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Podcast;
