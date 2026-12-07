
import React from "react";

// COMMUNITY PAGE
function Community({ page, newPost, setNewPost, addPost, posts }) {
  return (
    <>
      {page === "Community" && (
        <section className="section community-page">
          <h1>Travel Community</h1>
          <p>Connect, share and inspire other travelers.</p>

          <div className="community-layout">

            <aside className="community-menu">
              <p>📁 All Posts</p>
              <p>🖼 My Posts</p>
              <p>♡ Saved</p>
              <p>⚑ Feelings</p>
            </aside>

            <div className="post-area">

              <div className="post-create">
                <h3>Share Your Travel Story</h3>

                <textarea
                  value={newPost}
                  onChange={e => setNewPost(e.target.value)}
                  placeholder="Share your experience with travelers..."
                />

                <button onClick={addPost}>
                  Create Post
                </button>
              </div>

              {posts.map((post, i) => (
                <article className="post-card" key={i}>
                  <h3>👤 {post.name}</h3>
                  <p>{post.text}</p>

                  <div className="post-actions">
                    <span>♡ {post.likes}</span>
                    <span>▢ {post.comments}</span>
                  </div>
                </article>
              ))}

            </div>
          </div>
        </section>
      )}
    </>
  );
}


// COMMUNITY BANNER
function CommunityBanner({ go }) {
  return (
    <section className="community-banner">
      <h2>Share Your Travel Story</h2>
      <p>Connect, share & inspire other travelers.</p>

      <button onClick={() => go("Community")}>
        Join Community
      </button>
    </section>
  );
}


// EXPORT BOTH COMPONENTS
export { Community, CommunityBanner };


