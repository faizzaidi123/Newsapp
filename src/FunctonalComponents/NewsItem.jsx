import React, { useState } from 'react';

function timeAgo(dateString) {
  const date = new Date(dateString);
  const seconds = Math.floor((new Date() - date) / 1000);
  if (isNaN(seconds)) return '';
  const intervals = [
    { label: 'y', secs: 31536000 },
    { label: 'mo', secs: 2592000 },
    { label: 'd', secs: 86400 },
    { label: 'h', secs: 3600 },
    { label: 'm', secs: 60 },
  ];
  for (const i of intervals) {
    const count = Math.floor(seconds / i.secs);
    if (count >= 1) return `${count}${i.label} ago`;
  }
  return 'just now';
}

export default function NewsItem(props) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  function toggleLike() {
    setLiked(!liked);
  }

  function toggleBookmark() {
    setBookmarked(!bookmarked);
  }

  function shareArticle() {
    if (navigator.share) {
      navigator.share({
        title: props.title,
        text: props.description,
        url: props.url,
      });
    } else {
      setShowShare(!showShare);
    }
  }

  function copyLink() {
    navigator.clipboard.writeText(props.url);
    setShowShare(false);
  }

  return (
    <div className='col-xl-2 col-lg-3 col-md-4 col-sm-6'>
      <div className="card news-card">
        <div className="news-image-wrapper">
          {!imgLoaded && <div className="skeleton-img shimmer news-img-placeholder"></div>}
          <img
            src={props.pic}
            height={200}
            className="card-img-top"
            alt={props.title}
            style={{ display: imgLoaded ? 'block' : 'none' }}
            onLoad={() => setImgLoaded(true)}
            onError={(e) => { e.target.onerror = null; e.target.src = '/Faiz/gz.png'; setImgLoaded(true); }}
          />
          <span className="news-source-badge">{props.source}</span>
          <div className="news-overlay">
            <button className={`overlay-btn ${liked ? 'active' : ''}`} onClick={toggleLike} title="Like">
              <span className="material-symbols-outlined">{liked ? 'favorite' : 'favorite_border'}</span>
            </button>
            <button className={`overlay-btn ${bookmarked ? 'active-bookmark' : ''}`} onClick={toggleBookmark} title="Bookmark">
              <span className="material-symbols-outlined">{bookmarked ? 'bookmark' : 'bookmark_border'}</span>
            </button>
          </div>
        </div>
        <div className="card-body">
          <h5 className="card-title">{props.title}</h5>
          <div className='source-date'>
            <span className="news-time">
              <span className="material-symbols-outlined">schedule</span>
              {timeAgo(props.date)}
            </span>
            <span className="news-full-date">{new Date(props.date).toLocaleDateString()}</span>
          </div>
          <p className="card-text">{props.description}</p>
          <div className="news-actions">
            <a
              href={props.url}
              target='_blank'
              rel='noreferrer'
              className="btn read-more-btn"
            >
              Read Full Article
              <span className="material-symbols-outlined">arrow_outward</span>
            </a>
            <div className="share-wrapper">
              <button className="share-btn" onClick={shareArticle} title="Share">
                <span className="material-symbols-outlined">share</span>
              </button>
              {showShare && (
                <div className="share-popup">
                  <button onClick={copyLink}><span className="material-symbols-outlined">content_copy</span> Copy Link</button>
                  <a href={`https://wa.me/?text=${encodeURIComponent(props.url)}`} target="_blank" rel="noreferrer"><span className="material-symbols-outlined">chat</span> WhatsApp</a>
                  <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(props.url)}`} target="_blank" rel="noreferrer"><span className="material-symbols-outlined">flutter_dash</span> Twitter</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
