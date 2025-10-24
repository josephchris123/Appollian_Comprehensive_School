// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
// Share button functionality
function toggleShare() {
    const shareOptions = document.getElementById('shareOptions');
    shareOptions.style.display = shareOptions.style.display === 'block' ? 'none' : 'block';
}

// Comment toggle
function toggleComments() {
    const commentSection = document.getElementById('commentSection');
    commentSection.style.display = commentSection.style.display === 'block' ? 'none' : 'block';
}

// Simulate comment submission
function submitComment() {
    const commentInput = document.getElementById('commentInput');
    if (commentInput.value.trim()) {
        alert('Thank you for your comment! It will be reviewed and posted soon.');
        commentInput.value = '';
    }
}