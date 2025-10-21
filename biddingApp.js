// Captures bids from two users.
// Stores and retrieves bids using localStorage.
// Determines and displays the highest bid and bidder.
// Allows users to reset the bidding.

// Function to get bids from localStorage
function getBids() {
    const bids = localStorage.getItem('bids');
    return bids ? JSON.parse(bids) : { user1: 0, user2: 0 };
}

// Function to save bids to localStorage
function saveBids(bids) {
    localStorage.setItem('bids', JSON.stringify(bids));
}

// Function to update the display of bids and highest bidder
function updateDisplay() {
    const bids = getBids();
    document.getElementById('user1Bid').innerText = `User 1 Bid: $${bids.user1}`;
    document.getElementById('user2Bid').innerText = `User 2 Bid: $${bids.user2}`;

    let highestBidder = 'No bids yet';
    if (bids.user1 > bids.user2) {
        highestBidder = 'User 1 is leading';
    } else if (bids.user2 > bids.user1) {
        highestBidder = 'User 2 is leading';
    } else if (bids.user1 === bids.user2 && bids.user1 > 0) {
        highestBidder = 'It\'s a tie!';
    }
    // Obviously the tie is optional, but added for clarity.
    document.getElementById('highestBidder').innerText = highestBidder;
}

// Function to handle bid submission
function submitBid(user) {
    const bidInput = document.getElementById(`${user}BidInput`);
    const bidAmount = parseFloat(bidInput.value);
    if (isNaN(bidAmount) || bidAmount <= 0) {
        alert('Please enter a valid bid amount.');
        return;
    }

    const bids = getBids();
    bids[user] = Math.max(bids[user], bidAmount); // Only update if the new bid is higher
    saveBids(bids);
    updateDisplay();
    bidInput.value = '';
}

// Function to reset bids
function resetBids() {
    localStorage.removeItem('bids');
    updateDisplay();
}

// Event listeners for buttons
document.getElementById('user1BidButton').addEventListener('click', () => submitBid('user1'));
document.getElementById('user2BidButton').addEventListener('click', () => submitBid('user2'));
document.getElementById('resetButton').addEventListener('click', resetBids);

// Initial display update
updateDisplay();