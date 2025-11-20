document.addEventListener('DOMContentLoaded', () => {

    const csrfToken = document
        .querySelector('meta[name="csrf-token"]')
        .getAttribute('content');

    const quantitySpan = document.getElementById('product-quantity');

    document.querySelectorAll('.quantity-btn').forEach(button => {
        button.addEventListener('click', async () => {

            const url = button.dataset.url;

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': csrfToken,
                    'Accept': 'application/json'
                }
            });

            const data = await response.json();

            // Sagaidām, ka kontrolieris atgriež { quantity: ... }
            if (data.quantity !== undefined) {
                quantitySpan.textContent = data.quantity;
            }
        });
    });

});
