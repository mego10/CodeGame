
const modal = document.getElementById("addTaskModal");

function openModal() {
    modal.style.display = "block";
}

function closeModal() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

/**

 * @param {string} sectionId
 * @param {HTMLElement} clickedElement
 */
function showSection(sectionId, clickedElement) {

    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('hidden');
    });

    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    const targetSection = document.getElementById(sectionId + '-content');
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
    clickedElement.classList.add('active');
}

/**

 * @param {string} filterType
 * @param {HTMLElement} clickedTab
 */
function filterTasks(filterType, clickedTab) {
    document.querySelectorAll('.task-tabs .tab-item').forEach(tab => {
        tab.classList.remove('active');
    });
    clickedTab.classList.add('active');

    const workGroups = document.querySelectorAll('.task-group.work-group');
    const personalGroups = document.querySelectorAll('.task-group.personal-group');

    if (filterType === 'all') {
        workGroups.forEach(group => group.style.display = 'block');
        personalGroups.forEach(group => group.style.display = 'block');
    } else if (filterType === 'work') {
        workGroups.forEach(group => group.style.display = 'block');
        personalGroups.forEach(group => group.style.display = 'none');
    } else if (filterType === 'personal') {
        workGroups.forEach(group => group.style.display = 'none');
        personalGroups.forEach(group => group.style.display = 'block');
    }
}
document.addEventListener('DOMContentLoaded', () => {
    showSection('myday', document.getElementById('menu-myday'));
    const allTasksTab = document.querySelector('#alltasks-content .task-tabs .tab-item.active');
    if (allTasksTab) {
        filterTasks('all', allTasksTab);
    }
});