function generatePoem() {
    let text = document.getElementById("inputText").value;

    if (text.trim() === "") {
        alert("Please enter some text!");
        return;
    }

    // Step 1: Preprocessing
    text = text.toLowerCase();
    text = text.replace(/[^\w\s]/g, "");

    let words = text.split(/\s+/);

    // Step 2: Remove stopwords
    const stopwords = [
        "the", "is", "and", "in", "to", "of", "a", "with", "on",
        "for", "as", "by", "an", "be", "this", "that", "it"
    ];

    let filteredWords = words.filter(word => !stopwords.includes(word));

    // Step 3: Count frequency
    let freq = {};
    filteredWords.forEach(word => {
        freq[word] = (freq[word] || 0) + 1;
    });

    // Step 4: Get top 4 keywords
    let sortedWords = Object.keys(freq).sort((a, b) => freq[b] - freq[a]);
    let keywords = sortedWords.slice(0, 4);

    document.getElementById("keywords").innerText = keywords.join(", ");

    // Step 5: Generate poem
    let poem = `
${capitalize(keywords[0] || "Life")} whispers in the night,
${capitalize(keywords[1] || "Dreams")} shining soft and bright,
${capitalize(keywords[2] || "Hope")} flows like a silent stream,
${capitalize(keywords[3] || "Stars")} dancing in a dream.
`;

    document.getElementById("poem").innerText = poem;
}

// Helper function
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}