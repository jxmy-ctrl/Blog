
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality would go here
    console.log('Blog script loaded');
    
    // Example: Dark mode toggle
    const darkModeToggle = document.createElement('button');
    darkModeToggle.innerHTML = '<i class="far fa-moon"></i>';
    darkModeToggle.className = 'fixed bottom-4 right-4 bg-gray-800 text-white p-3 rounded-full shadow-lg';
    document.body.appendChild(darkModeToggle);
    
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('bg-gray-900');
        document.body.classList.toggle('text-white');
    });
    
    // Article read time calculation
    const articles = document.querySelectorAll('article');
    articles.forEach(article => {
        const content = article.querySelector('p').textContent;
        const wordCount = content.split(/\s+/).length;
        const readTime = Math.ceil(wordCount / 200); // Average reading speed
        
        const readTimeElement = document.createElement('div');
        readTimeElement.className = 'text-gray-600 text-sm mt-2';
        readTimeElement.innerHTML = `<i class="far fa-clock"></i> ${readTime} min read`;
        
        article.querySelector('div.flex.items-center').appendChild(readTimeElement);
    });
});
