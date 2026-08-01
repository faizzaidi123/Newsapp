import React, { useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useAuth } from './AuthContext';
import NewsItem from './NewsItem';
import NewsItemSkeleton from './NewsItemSkeleton';

function WelcomeBanner() {
  const { isLoggedIn, currentUser } = useAuth();
  const [timeOfDay, setTimeOfDay] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setTimeOfDay('Good Morning');
    else if (hour < 17) setTimeOfDay('Good Afternoon');
    else setTimeOfDay('Good Evening');
  }, []);

  if (!isLoggedIn) return null;

  return (
    <div className="welcome-banner">
      <div className="welcome-content">
        <span className="material-symbols-outlined welcome-icon">waving_hand</span>
        <div>
          <h4>{timeOfDay}, {currentUser?.name}!</h4>
          <p>Welcome back to your personalised news feed. Here's what's making headlines.</p>
        </div>
      </div>
    </div>
  );
}

export default function Home(props) {
  const [articles, setArticles] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch initial articles
  async function getAPIData() {
    setLoading(true);
    setError(false);
    setPage(1);
    try {
      let response = await fetch(
        `https://newsapi.org/v2/everything?q=${props.search || props.q}&language=${props.language}&pageSize=24&page=1&sortBy=publishedAt&apiKey=05a9bf3cad5d4a2fac2c57c17ab556de`
      );
      response = await response.json();
      if (response.status === 'ok') {
        setArticles(response.articles.filter((x) => x.title !== '[Removed]'));
        setTotalResults(response.totalResults);
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  // Fetch more articles on scroll
  async function fetchData() {
    let nextPage = page + 1;
    setPage(nextPage);
    let response = await fetch(
      `https://newsapi.org/v2/everything?q=${props.search || props.q}&language=${props.language}&pageSize=24&page=${nextPage}&sortBy=publishedAt&apiKey=05a9bf3cad5d4a2fac2c57c17ab556de`
    );
    response = await response.json();
    if (response.status === 'ok') {
      setArticles((prevArticles) =>
        prevArticles.concat(response.articles.filter((x) => x.title !== '[Removed]'))
      );
    }
  }

  useEffect(() => {
    getAPIData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  const topic = props.search || props.q;

  return (
    <div className="container-fluid page-fade-in">
      <WelcomeBanner />

      <div className="section-divider">
        <span className="section-eyebrow">Section</span>
        <h5 className="section-title text-capitalize">{topic}</h5>
        <span className="section-count">
          {loading ? 'Fetching latest stories…' : `${totalResults.toLocaleString()} stories`}
        </span>
      </div>

      {error && (
        <div className="feed-error">
          <span className="material-symbols-outlined">wifi_off</span>
          <div>
            <h6>We couldn't load this section</h6>
            <p>Please check your connection and try again in a moment.</p>
          </div>
          <button className="btn btn-solid-nav" onClick={getAPIData}>Retry</button>
        </div>
      )}

      {loading && !error && (
        <div className="row">
          {Array.from({ length: 8 }).map((_, i) => (
            <NewsItemSkeleton key={i} />
          ))}
        </div>
      )}

      {!loading && !error && articles.length === 0 && (
        <div className="feed-empty">
          <span className="material-symbols-outlined">search_off</span>
          <h6>No stories found for "{topic}"</h6>
          <p>Try a different keyword or explore another section from the menu.</p>
        </div>
      )}

      {!loading && !error && articles.length > 0 && (
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchData}
          hasMore={articles.length < totalResults}
          loader={
            <div className="my-5 text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          }
        >
          <div className="row">
            {articles.map((item, index) => (
              <NewsItem
                key={index}
                source={item.source.name || 'N/A'}
                title={item.title}
                description={item.description}
                url={item.url}
                pic={item.urlToImage || '/Faiz/gz.png'}
                date={item.publishedAt}
              />
            ))}
          </div>
        </InfiniteScroll>
      )}
    </div>
  );
}
