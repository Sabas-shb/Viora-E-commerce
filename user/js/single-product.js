// Single Product JS

function changeImage(element, src) {
    document.getElementById('mainImage').src = src;

    // Update active class
    document.querySelectorAll('.gallery-thumb').forEach(thumb => {
        thumb.classList.remove('active');
    });
    element.classList.add('active');
}

function incrementQty() {
    const input = document.getElementById('qtyInput');
    let value = parseInt(input.value);
    input.value = value + 1;
}

function decrementQty() {
    const input = document.getElementById('qtyInput');
    let value = parseInt(input.value);
    if (value > 1) {
        input.value = value - 1;
    }
}
