document.addEventListener("DOMContentLoaded", () => {
    const card = document.querySelector('[data-testid="test-todo-card"]');
    const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
    const statusBadge = document.querySelector('[data-testid="test-todo-status"]');
    const editBtn = document.querySelector('[data-testid="test-todo-edit-button"]');
    const deleteBtn = document.querySelector('[data-testid="test-todo-delete-button"]');
    const timeRemainingEl = document.querySelector('[data-testid="test-todo-time-remaining"]');
    const dueDateEl = document.querySelector('[data-testid="test-todo-due-date"]');

    // Set Due Date explicitly based on the latest context (or dynamic offset)
    // Here we use Date.now() + 3 days for the live demonstration.
    const dueDate = new Date(Date.now() + (3 * 24 * 60 * 60 * 1000));
    
    // Format the date nicely e.g., "April 17, 2026"
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = dueDate.toLocaleDateString(undefined, options);
    dueDateEl.textContent = `${formattedDate}`;
    dueDateEl.setAttribute('datetime', dueDate.toISOString());

    function updateTimeRemaining() {
        if (checkbox.checked) {
            timeRemainingEl.textContent = "Completed";
            timeRemainingEl.parentElement.style.color = "var(--done-status-text)";
            return;
        }

        const now = new Date();
        const diffMs = dueDate - now;
        
        if (diffMs < 0) {
            const overdueHours = Math.floor(Math.abs(diffMs) / (1000 * 60 * 60));
            if (overdueHours < 24) {
               timeRemainingEl.textContent = `Overdue by ${overdueHours} hours`; 
            } else {
               const overdueDays = Math.floor(overdueHours / 24);
               timeRemainingEl.textContent = `Overdue by ${overdueDays} days`;
            }
            timeRemainingEl.parentElement.style.color = "var(--tag-urgent-text)";
        } else {
            // Future
            const daysMs = 24 * 60 * 60 * 1000;
            const diffDays = Math.floor(diffMs / daysMs);
            const diffHours = Math.floor((diffMs % daysMs) / (1000 * 60 * 60));
            const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

            timeRemainingEl.parentElement.style.color = "#fbbf24";

            if (diffDays > 1) {
                timeRemainingEl.textContent = `Due in ${diffDays} days`;
            } else if (diffDays === 1) {
                timeRemainingEl.textContent = "Due tomorrow";
            } else if (diffHours > 0) {
                timeRemainingEl.textContent = `Due in ${diffHours} hours`;
            } else if (diffMins > 0) {
                timeRemainingEl.textContent = `Due in ${diffMins} minutes`;
            } else {
                timeRemainingEl.textContent = "Due now!";
                timeRemainingEl.parentElement.style.color = "var(--tag-urgent-text)";
            }
        }
    }

    // Toggle Task Complete Behaviour
    checkbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            card.classList.add('state-done');
            statusBadge.textContent = "Done";
            statusBadge.classList.remove('status-pending');
            statusBadge.classList.add('status-done');
            statusBadge.setAttribute('aria-label', 'Status: Done');
            updateTimeRemaining();
        } else {
            card.classList.remove('state-done');
            statusBadge.textContent = "Pending";
            statusBadge.classList.remove('status-done');
            statusBadge.classList.add('status-pending');
            statusBadge.setAttribute('aria-label', 'Status: Pending');
            updateTimeRemaining();
        }
    });

    // Buttons Actions for demonstration
    editBtn.addEventListener('click', () => {
        console.log("Edit clicked");
    });

    deleteBtn.addEventListener('click', () => {
        alert("Delete clicked");
    });

    // Initial Setup
    updateTimeRemaining();
    // Live update roughly every 60 seconds
    setInterval(updateTimeRemaining, 60000);
});
