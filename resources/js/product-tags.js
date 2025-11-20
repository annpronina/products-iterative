document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('tag-input');
    const container = document.getElementById('tags-container');
    const hiddenInput = document.getElementById('tags-hidden');
    const addBtn = document.getElementById('add-tag-btn');

    // Saglabā sākotnējās birkas
    let tags = Array.from(container.querySelectorAll('.tag-item')).map(
        span => span.dataset.name
    );

    function updateHidden() {
        hiddenInput.value = JSON.stringify(tags);
    }

    function addTag(name) {
        if (!name || tags.includes(name)) return;
        tags.push(name);

        const span = document.createElement('span');
        span.classList.add('tag-item');
        span.dataset.name = name;
        span.innerHTML = `${name} <button type="button" class="remove-tag">×</button>`;
        container.appendChild(span);

        span.querySelector('.remove-tag').addEventListener('click', () => {
            removeTag(name, span);
        });

        updateHidden();
    }

    function removeTag(name, element) {
        tags = tags.filter(t => t !== name);
        element.remove();
        updateHidden();
    }

    addBtn.addEventListener('click', () => {
        addTag(input.value.trim());
        input.value = '';
    });

    updateHidden(); // inicializē hidden input ar esošajām birkām
});

//chatgpt uzgenereja