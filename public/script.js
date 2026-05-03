document.addEventListener('DOMContentLoaded', () => {
    const timeline = document.getElementById('schedule-timeline');
    const searchInput = document.getElementById('categorySearch');
    let scheduleData = [];

    // Fetch schedule data from the API
    fetch('/api/schedule')
        .then(response => response.json())
        .then(data => {
            scheduleData = data;
            renderSchedule(scheduleData);
        })
        .catch(error => {
            console.error('Error fetching schedule:', error);
            timeline.innerHTML = '<div class="error">Failed to load schedule. Please try again later.</div>';
        });

    // Render the schedule items
    function renderSchedule(items, filterText = '') {
        timeline.innerHTML = '';
        const lowerFilter = filterText.toLowerCase().trim();

        items.forEach(item => {
            const isMatch = lowerFilter === '' || 
                (item.type === 'talk' && item.categories.some(cat => cat.toLowerCase().includes(lowerFilter)));

            // If we are searching, we only show matching talks (hiding transitions and breaks)
            // If search is empty, we show everything.
            if (lowerFilter !== '' && !isMatch) return;
            if (lowerFilter !== '' && item.type !== 'talk') return;

            const itemElement = document.createElement('div');
            itemElement.className = `schedule-item ${item.type}`;

            let content = '';
            if (item.type === 'talk') {
                const categoriesHtml = item.categories
                    .map(cat => `<span class="category-tag">${cat}</span>`)
                    .join('');

                content = `
                    <span class="time-label">${item.startTime} - ${item.endTime}</span>
                    <div class="card">
                        <h2 class="talk-title">${item.title}</h2>
                        <p class="speakers">${item.speakers.join(' & ')}</p>
                        <p class="description">${item.description}</p>
                        <div class="categories">
                            ${categoriesHtml}
                        </div>
                    </div>
                `;
            } else {
                content = `
                    <span class="time-label">${item.startTime} - ${item.endTime}</span>
                    <div class="card">
                        <span class="simple-title">${item.title}</span>
                    </div>
                `;
            }

            itemElement.innerHTML = content;
            timeline.appendChild(itemElement);
        });

        if (timeline.children.length === 0) {
            timeline.innerHTML = '<div id="loading">No talks found matching that category.</div>';
        }
    }

    // Search functionality
    searchInput.addEventListener('input', (e) => {
        renderSchedule(scheduleData, e.target.value);
    });
});
