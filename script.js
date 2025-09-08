document.addEventListener('DOMContentLoaded', () => {
    const nodes = document.querySelectorAll('.sub-branch .verb-tense-node');

    nodes.forEach(node => {
        node.addEventListener('click', () => {
            // Find the sibling 'details' div
            const details = node.nextElementSibling;
            
            // Toggle the 'active' class to show/hide the details
            details.classList.toggle('active');

            // Optional: Close other open details
            const allDetails = document.querySelectorAll('.details');
            allDetails.forEach(d => {
                if (d !== details && d.classList.contains('active')) {
                    d.classList.remove('active');
                }
            });
        });
    });
});