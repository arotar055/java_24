const commentInput = document.getElementById('comment');
const charCount = document.getElementById('charCount');
const submitBtn = document.getElementById('submitBtn');

function countValidChars(text) {
    // Видаляємо зайві пробіли та інші заповнювачі
    const cleaned = text.replace(/\s+/g, ' ').trim();
    return cleaned.length;
}

commentInput.addEventListener('input', () => {
    const validLength = countValidChars(commentInput.value);
    charCount.textContent = validLength;

    // Блокування кнопки, якщо менше 10 символів
    submitBtn.disabled = validLength < 10;
});
