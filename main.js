document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.getElementById('blogGrid');
    let posts = [];
    function render(filter = '') {
        const selected = filter ? posts.filter(post => post.category.includes(filter)) : posts;
        grid.replaceChildren();
        selected.forEach(post => {
            const article = document.createElement('article'); article.className = 'post-card';
            const link = document.createElement('a'); link.href = `/${post.slug}/`;
            const image = document.createElement('img'); image.src = post.image; image.alt = post.imageAlt || post.title; image.loading = 'lazy';
            image.addEventListener('error', () => { image.src = '/images/europe.webp'; image.alt = 'A landscape in Europe'; }, { once: true });
            link.appendChild(image);
            const meta = document.createElement('span'); meta.className = 'post-meta'; meta.textContent = post.category;
            const heading = document.createElement('h3'); const title = document.createElement('a'); title.href = link.href; title.textContent = post.title; heading.appendChild(title);
            const excerpt = document.createElement('p'); excerpt.textContent = post.excerpt;
            const more = document.createElement('a'); more.className = 'read-more'; more.href = link.href; more.textContent = 'Read the story';
            article.append(link, meta, heading, excerpt, more); grid.appendChild(article);
        });
    }
    try {
        let response = await fetch(`/api/posts?t=${Date.now()}`);
        if (!response.ok) response = await fetch(`/posts.json?t=${Date.now()}`);
        if (!response.ok) throw new Error('Unable to load stories');
        posts = await response.json(); render();
        document.querySelectorAll('[data-filter]').forEach(link => link.addEventListener('click', () => render(link.dataset.filter)));
    } catch (error) { console.error(error); grid.textContent = 'Stories could not be loaded. Please try again later.'; }
});
