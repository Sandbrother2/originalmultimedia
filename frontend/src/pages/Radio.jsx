import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Radio as RadioIcon, Signal } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { mockRadioStations } from '../mock';

const Radio = () => {
  const [stations] = useState(mockRadioStations);
  const [currentStation, setCurrentStation] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(100);
  const audioRef = useRef(null);

  useEffect(() => {
    if (currentStation && audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error('Play error:', e));
      }
    }
  }, [currentStation]);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!currentStation) {
      // Start with first station
      setCurrentStation(stations[0]);
      setIsPlaying(true);
      return;
    }

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(e => console.error('Play error:', e));
    }
    setIsPlaying(!isPlaying);
  };

  const selectStation = (station) => {
    setCurrentStation(station);
    setIsPlaying(true);
  };

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="pb-16 px-6 md:px-20" style={{ paddingTop: '180px' }}>
        <div className="max-w-6xl mx-auto text-center">
          <RadioIcon size={64} className="text-cyan-400 mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="text-cyan-400">Radio</span> Stations
          </h1>
          <p className="text-xl text-white/85 leading-relaxed max-w-3xl mx-auto">
            Stream live radio from around the world. Discover music, news, talk shows, and more.
          </p>
        </div>
      </section>

      {/* Radio Player */}
      {currentStation && (
        <section className="pb-12 px-6 md:px-20">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 p-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-full md:w-1/3">
                  <div className="aspect-square bg-gradient-to-br from-red-600 to-cyan-400 flex items-center justify-center">
                    <Signal size={80} className="text-white" />
                  </div>
                </div>
                <div className="w-full md:w-2/3">
                  <div className="inline-block px-3 py-1 bg-red-600/10 border border-red-600/30 text-red-500 text-xs font-bold mb-3">
                    {isPlaying ? 'LIVE NOW' : 'PAUSED'}
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-2">{currentStation.name}</h2>
                  <p className="text-cyan-400 mb-4">{currentStation.location}</p>
                  <p className="text-white/85 mb-6">{currentStation.description}</p>

                  {/* Player Controls */}
                  <div className="space-y-4">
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
                          value={volume}
                          onChange={handleVolumeChange}
                          className="w-24 h-2 bg-white/20 appearance-none cursor-pointer"
                          style={{
                            background: `linear-gradient(to right, #00FFFF 0%, #00FFFF ${volume}%, rgba(255,255,255,0.2) ${volume}%, rgba(255,255,255,0.2) 100%)`
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {currentStation && <audio ref={audioRef} src={currentStation.streamUrl} />}
            </div>
          </div>
        </section>
      )}

      {/* Stations Grid */}
      <section className="pb-20 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Available Stations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stations.map((station) => (
              <div
                key={station.id}
                onClick={() => selectStation(station)}
                className={`p-6 border cursor-pointer transition-all duration-400 ${
                  currentStation?.id === station.id
                    ? 'bg-cyan-400/10 border-cyan-400'
                    : 'bg-white/5 border-white/10 hover:border-cyan-400/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 flex items-center justify-center ${
                    currentStation?.id === station.id ? 'bg-cyan-400' : 'bg-white/10'
                  }`}>
                    <RadioIcon size={32} className={currentStation?.id === station.id ? 'text-black' : 'text-white'} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-1">{station.name}</h3>
                    <p className="text-cyan-400 text-sm mb-2">{station.location}</p>
                    <p className="text-white/70 text-xs">{station.genre}</p>
                  </div>
                </div>
                {currentStation?.id === station.id && isPlaying && (
                  <div className="mt-4 flex items-center gap-2 text-cyan-400 text-xs">
                    <Signal size={14} className="animate-pulse" />
                    <span>Live Streaming</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Radio;