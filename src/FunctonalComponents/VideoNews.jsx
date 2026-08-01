import React, { useState, useRef } from 'react';

const liveChannels = [
  { id: 1, name: 'WION Live', embedId: '1wECsnGZcfc', category: 'English News' },
  { id: 2, name: 'Aaj Tak Live', embedId: 'Nq2wYlWFucg', category: 'Hindi News' },
  { id: 3, name: 'ABP News Live', embedId: 'nyd-xznCpJc', category: 'Hindi News' },
  { id: 4, name: 'India TV Live', embedId: 'B9y_6i9bYHc', category: 'Hindi News' }
];

const trendingVideos = [
  { id: 1, title: 'Top Headlines Today', embedId: 'F3zM_o372Ww', duration: '15:30' },
  { id: 2, title: 'Breaking News Roundup', embedId: 'h3MuIUNCCzI', duration: '12:45' },
  { id: 3, title: 'Sports News Update', embedId: 'nGQz9j4rPo8', duration: '08:20' },
  { id: 4, title: 'Tech News Weekly', embedId: 'R7iN71uJcG0', duration: '10:15' }
];

export default function VideoNews() {
  const [activeTab, setActiveTab] = useState('live');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoType, setVideoType] = useState('youtube');
  const [uploadedVideos, setUploadedVideos] = useState([]);
  const fileInputRef = useRef(null);

  function handleFileUpload(e) {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const newVideos = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name.replace(/\.[^/.]+$/, ''),
      url: URL.createObjectURL(file),
      size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      date: new Date().toLocaleDateString()
    }));
    setUploadedVideos(prev => [...prev, ...newVideos]);
  }

  function deleteUploadedVideo(id, url) {
    URL.revokeObjectURL(url);
    setUploadedVideos(prev => prev.filter(v => v.id !== id));
  }

  function openYoutubeVideo(embedId) {
    setVideoType('youtube');
    setSelectedVideo(embedId);
  }

  function openLocalVideo(url) {
    setVideoType('local');
    setSelectedVideo(url);
  }

  function closeModal() {
    setSelectedVideo(null);
  }

  return (
    <div className="container-fluid video-news-container">
      <div className="video-header">
        <h2 className="text-light text-center p-3">
          <span className="material-symbols-outlined me-2">play_circle</span>
          Video News
        </h2>
        <div className="video-tabs">
          <button className={`video-tab ${activeTab === 'live' ? 'active' : ''}`} onClick={() => { setActiveTab('live'); closeModal(); }}>
            <span className="material-symbols-outlined">live_tv</span> Live Channels
          </button>
          <button className={`video-tab ${activeTab === 'trending' ? 'active' : ''}`} onClick={() => { setActiveTab('trending'); closeModal(); }}>
            <span className="material-symbols-outlined">trending_up</span> Trending Videos
          </button>
          <button className={`video-tab ${activeTab === 'upload' ? 'active' : ''}`} onClick={() => { setActiveTab('upload'); closeModal(); }}>
            <span className="material-symbols-outlined">upload</span> My Videos
          </button>
        </div>
      </div>

      {activeTab === 'live' && (
        <div className="video-section">
          <h4 className="text-light mb-3"><span className="live-badge">&#9679; LIVE</span> News Channels</h4>
          <div className="row">
            {liveChannels.map((channel) => (
              <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12 mb-4" key={channel.id}>
                <div className="video-card" onClick={() => openYoutubeVideo(channel.embedId)}>
                  <div className="video-thumbnail">
                    <img src={`https://img.youtube.com/vi/${channel.embedId}/mqdefault.jpg`} alt={channel.name} className="w-100" onError={(e) => { e.target.src = '/Faiz/gz.png'; }} />
                    <div className="play-overlay"><span className="material-symbols-outlined">play_arrow</span></div>
                    <span className="live-tag">LIVE</span>
                  </div>
                  <div className="video-info">
                    <h5 className="video-title">{channel.name}</h5>
                    <span className="video-category">{channel.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'trending' && (
        <div className="video-section">
          <h4 className="text-light mb-3"><span className="material-symbols-outlined me-2">whatshot</span> Trending News Videos</h4>
          <div className="row">
            {trendingVideos.map((video) => (
              <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12 mb-4" key={video.id}>
                <div className="video-card" onClick={() => openYoutubeVideo(video.embedId)}>
                  <div className="video-thumbnail">
                    <img src={`https://img.youtube.com/vi/${video.embedId}/mqdefault.jpg`} alt={video.title} className="w-100" onError={(e) => { e.target.src = '/Faiz/gz.png'; }} />
                    <div className="play-overlay"><span className="material-symbols-outlined">play_arrow</span></div>
                    <span className="duration-tag">{video.duration}</span>
                  </div>
                  <div className="video-info">
                    <h5 className="video-title">{video.title}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'upload' && (
        <div className="video-section">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="text-light mb-0"><span className="material-symbols-outlined me-2">folder_open</span> My Uploaded Videos</h4>
            <button className="btn btn-light upload-action-btn" onClick={() => fileInputRef.current?.click()}>
              <span className="material-symbols-outlined me-1">upload</span> Upload Video
            </button>
          </div>
          <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept="video/*" multiple onChange={handleFileUpload} />
          {uploadedVideos.length === 0 ? (
            <div className="empty-upload text-center py-5">
              <span className="material-symbols-outlined empty-icon">video_library</span>
              <h5 className="text-light mt-3">No videos uploaded yet</h5>
              <p className="text-light opacity-75">Click "Upload Video" to add your own videos</p>
              <p className="text-muted small">Supports MP4, WebM, AVI, MOV and other video formats</p>
            </div>
          ) : (
            <div className="row">
              {uploadedVideos.map((video) => (
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12 mb-4" key={video.id}>
                  <div className="video-card">
                    <div className="video-thumbnail local-video-thumb" onClick={() => openLocalVideo(video.url)}>
                      <div className="local-video-placeholder"><span className="material-symbols-outlined">movie</span></div>
                      <div className="play-overlay"><span className="material-symbols-outlined">play_arrow</span></div>
                      <span className="duration-tag">{video.size}</span>
                    </div>
                    <div className="video-info">
                      <h5 className="video-title">{video.name}</h5>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="video-category">Uploaded: {video.date}</span>
                        <button className="btn btn-sm btn-outline-danger delete-video-btn" onClick={(e) => { e.stopPropagation(); deleteUploadedVideo(video.id, video.url); }} title="Delete">
                          <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {selectedVideo && (
        <div className="video-modal" onClick={closeModal}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="video-modal-close" onClick={closeModal}><span className="material-symbols-outlined">close</span></button>
            <div className="video-player-wrapper">
              {videoType === 'youtube' ? (
                <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1&rel=0`} title="Video Player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
              ) : (
                <video src={selectedVideo} controls autoPlay style={{ width: '100%', height: '100%', borderRadius: '8px' }}>Your browser does not support the video tag.</video>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
