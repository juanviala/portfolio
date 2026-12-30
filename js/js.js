document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('myModal');
    const modalContentContainer = document.getElementById('modal-content-container');
    const closeModal = document.querySelector('.modal-close');

    if (!modal || !modalContentContainer || !closeModal) {
        return;
    }

    document.querySelectorAll('.grid-item').forEach((item) => {
        item.addEventListener('click', () => {
            const type = item.getAttribute('data-type');
            const src = item.getAttribute('data-src');
            const title = item.getAttribute('data-title');

            modalContentContainer.innerHTML = '';

            if (type === 'video') {
                const video = document.createElement('video');
                video.controls = true;
                video.autoplay = true;
                video.playsInline = true;

                const source = document.createElement('source');
                source.src = src;
                source.type = 'video/mp4';

                video.appendChild(source);
                modalContentContainer.appendChild(video);
            } else if (type === 'image') {
                const img = document.createElement('img');
                img.src = src;
                img.alt = title || 'Portfolio preview';
                modalContentContainer.appendChild(img);
            }

            if (title) {
                const caption = document.createElement('p');
                caption.className = 'modal-caption';
                caption.textContent = title;
                modalContentContainer.appendChild(caption);
            }

            modal.classList.add('active');
        });
    });

    const closeTheModal = () => {
        modal.classList.remove('active');
        const video = modalContentContainer.querySelector('video');
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
        modalContentContainer.innerHTML = '';
    };

    closeModal.addEventListener('click', closeTheModal);

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeTheModal();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('active')) {
            closeTheModal();
        }
    });
});