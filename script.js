// Get references to elements
const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const responseMessage = document.getElementById('responseMessage');
const buttonGroup = document.querySelector('.button-group');

// --- YES Button Logic ---
yesButton.addEventListener('click', () => {
    // 1. Hide the question and buttons
    document.getElementById('question').classList.add('hidden');
    buttonGroup.classList.add('hidden');
    
    // 2. Display the success message
    responseMessage.textContent = "YES! Thank you, my heart is so happy! ❤️";
    responseMessage.classList.remove('hidden');
});

// --- NO Button Anti-Click Logic (The Fun Part!) ---
let noClickCount = 0;
const maxAttempts = 3; 

// This function calculates new random X, Y coordinates for the button
function moveNoButton() {
    // Get the size of the container to keep the button inside
    const containerRect = buttonGroup.getBoundingClientRect();
    
    // Calculate new random offsets within the container boundaries
    // We subtract 150 and 50 to ensure the button doesn't go completely off the edge
    const newX = Math.random() * (containerRect.width - 150); 
    const newY = Math.random() * (containerRect.height - 50);

    // Apply the movement using CSS translate
    noButton.style.transform = `translate(${newX}px, ${newY}px)`;
    noButton.style.transition = 'transform 0.1s ease-out'; // Make the movement fast
}

// Attach the move function to the hover event
noButton.addEventListener('mouseover', moveNoButton);

// --- NO Button Actual Click Logic ---
noButton.addEventListener('click', () => {
    noClickCount++;

    if (noClickCount >= maxAttempts) {
        // --- Final NO response (after 3 tries) ---
        noButton.style.display = 'none';
        yesButton.style.display = 'none';
        document.getElementById('question').textContent = "I see. It was worth a shot!";
        
        responseMessage.textContent = "Thank you for the honesty. I respect your decision.";
        responseMessage.classList.remove('hidden');
    } else {
        // --- Prompt to Try Again (Less than 3 tries) ---
        noButton.textContent = `Are you sure? Try Again (${maxAttempts - noClickCount} left)`;
        
        // Reset the position immediately after the click
        noButton.style.transform = 'translate(0, 0)';
    }
});