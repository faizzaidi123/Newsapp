import React from 'react';

export default function NewsItemSkeleton() {
  return (
    <div className='col-xl-2 col-lg-3 col-md-4 col-sm-6'>
      <div className="card news-card skeleton-card">
        <div className="skeleton-img shimmer"></div>
        <div className="card-body">
          <div className="skeleton-line shimmer" style={{ width: '90%', height: '14px' }}></div>
          <div className="skeleton-line shimmer" style={{ width: '65%', height: '14px', marginTop: '8px' }}></div>
          <hr />
          <div className="d-flex justify-content-between">
            <div className="skeleton-line shimmer" style={{ width: '40%', height: '10px' }}></div>
            <div className="skeleton-line shimmer" style={{ width: '25%', height: '10px' }}></div>
          </div>
          <hr />
          <div className="skeleton-line shimmer" style={{ width: '100%', height: '10px', marginTop: '6px' }}></div>
          <div className="skeleton-line shimmer" style={{ width: '100%', height: '10px', marginTop: '6px' }}></div>
          <div className="skeleton-line shimmer" style={{ width: '80%', height: '10px', marginTop: '6px' }}></div>
          <div className="skeleton-line shimmer" style={{ width: '100%', height: '34px', marginTop: '16px', borderRadius: '20px' }}></div>
        </div>
      </div>
    </div>
  );
}
