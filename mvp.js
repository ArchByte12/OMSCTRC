document.addEventListener('DOMContentLoaded', function () {
    // --- MOCK DATA ---
    let theses = [
        { id: 1, title: 'Development of a Web-Based Archive Thesis Monitoring System', authors: 'Mary Ann P. Javier, Janice Junio, Emmanuel A. Carculan', year: 2025, adviser: 'Archelly L. Bautista', status: 'Approved', abstract: 'This capstone project aims to develop a web-based Archive Thesis Monitoring System that will improve the submission, tracking, and management of research documentation for the RDE Unit of OMSC-Mamburao Campus.', location: 'San Jose - Box 1A' },
        { id: 2, title: 'Online Enrollment System with Decision Support', authors: 'John Doe, Jane Smith', year: 2024, adviser: 'Ian F. Bautista', status: 'Approved', abstract: 'An online system designed to streamline the enrollment process and provide data-driven insights for administrators.', location: 'San Jose - Box 1A' },
        { id: 3, title: 'IoT-Based Smart Agriculture Monitoring', authors: 'Peter Jones', year: 2024, adviser: 'Hanz C. Bausa', status: 'Pending', abstract: 'Utilizes IoT devices to monitor soil moisture, temperature, and other environmental factors to optimize crop yield.', location: 'Mamburao Office' },
        { id: 4, title: 'E-Learning Platform for K-12 Education', authors: 'Susan Williams, David Brown', year: 2023, adviser: 'Noellyn Kate A. Tapales', status: 'Approved', abstract: 'A comprehensive e-learning platform featuring interactive modules, video lectures, and automated quizzing for K-12 students.', location: 'San Jose - Box 2B' },
        { id: 5, title: 'Mobile Health Consultation App', authors: 'Maria Garcia', year: 2025, adviser: 'Leonard Flores', status: 'For Revision', abstract: 'A mobile application that connects patients with doctors for remote consultations and prescription management.', location: 'Mamburao Office' },
    ];

    const faculty = [
        { name: 'Archelly L. Bautista', position: 'Adviser', publications: [1] },
        { name: 'Ian F. Bautista, MSIT', position: 'Panel Member', publications: [2] },
        { name: 'Hanz C. Bausa', position: 'Panel Member', publications: [3] },
        { name: 'Noellyn Kate A. Tapales, MAEd', position: 'Research Coordinator', publications: [4] },
        { name: 'Leonard Flores, MIT', position: 'RECO Member', publications: [5] },
    ];

    // --- DOM ELEMENTS ---
    const views = document.querySelectorAll('.view');
    const navLinks = document.querySelectorAll('.sidebar-link');
    const loginModal = document.getElementById('login-modal');
    const thesisFormModal = document.getElementById('thesis-form-modal');
    const adminSidebar = document.getElementById('admin-sidebar');
    const publicHeader = document.getElementById('public-header');

    // --- STATE MANAGEMENT ---
    let isLoggedIn = false;

    // --- RENDER FUNCTIONS ---
    const renderThesisList = (thesesToRender) => {
        const thesisListContainer = document.getElementById('thesis-list');
        thesisListContainer.innerHTML = '';
        if (thesesToRender.length === 0) {
            thesisListContainer.innerHTML = `<p class="text-gray-600 col-span-full text-center">No matching theses found.</p>`;
            return;
        }
        thesesToRender.forEach(thesis => {
            const thesisCard = `
                <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                    <h3 class="font-bold text-lg text-emerald-800 mb-2">${thesis.title}</h3>
                    <p class="text-gray-600 text-sm mb-1"><strong>Authors:</strong> ${thesis.authors}</p>
                    <p class="text-gray-600 text-sm mb-4"><strong>Year:</strong> ${thesis.year}</p>
                    <p class="text-gray-700 text-sm italic">"${thesis.abstract.substring(0, 100)}..."</p>
                </div>
            `;
            thesisListContainer.innerHTML += thesisCard;
        });
    };

    const renderManageTable = () => {
        const tableBody = document.getElementById('manage-thesis-table-body');
        tableBody.innerHTML = '';
        theses.forEach(thesis => {
            let statusColor = 'bg-yellow-100 text-yellow-800';
            if (thesis.status === 'Approved') statusColor = 'bg-green-100 text-green-800';
            if (thesis.status === 'For Revision') statusColor = 'bg-red-100 text-red-800';

            const tableRow = `
                <tr class="border-b hover:bg-gray-50">
                    <td class="p-3">${thesis.title}</td>
                    <td class="p-3">${thesis.authors}</td>
                    <td class="p-3">${thesis.year}</td>
                    <td class="p-3"><span class="px-2 py-1 text-sm rounded-full ${statusColor}">${thesis.status}</span></td>
                    <td class="p-3">
                        <button class="text-blue-600 hover:underline mr-2">Edit</button>
                        <button class="text-red-600 hover:underline">Delete</button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += tableRow;
        });
    };

    const renderFacultyProfiles = () => {
        const facultyListContainer = document.getElementById('faculty-list');
        facultyListContainer.innerHTML = '';
        faculty.forEach(prof => {
            const publicationsHtml = prof.publications.map(pubId => {
                const thesis = theses.find(t => t.id === pubId);
                return thesis ? `<li class="ml-4 text-sm text-gray-600">${thesis.title} (${thesis.year})</li>` : '';
            }).join('');

            const facultyCard = `
                <div class="bg-white rounded-lg shadow-md p-4">
                    <details>
                        <summary class="font-semibold text-lg text-gray-800 cursor-pointer">${prof.name} - <span class="text-base font-normal text-gray-600">${prof.position}</span></summary>
                        <div class="mt-2 pl-4 border-l-2 border-emerald-500">
                            <h4 class="font-semibold mt-2">Publications Handled:</h4>
                            <ul class="list-disc list-inside mt-1">${publicationsHtml}</ul>
                        </div>
                    </details>
                </div>
            `;
            facultyListContainer.innerHTML += facultyCard;
        });
    };

    const updateStats = () => {
        document.getElementById('stat-total').textContent = theses.length;
        document.getElementById('stat-endorsed').textContent = theses.filter(t => t.status === 'Approved').length;
        document.getElementById('stat-pending').textContent = theses.filter(t => t.status === 'Pending').length;
    };


    // --- UI CONTROL ---
    const showView = (viewId) => {
        views.forEach(view => view.style.display = 'none');
        const activeView = document.getElementById(viewId);
        if (activeView) {
            activeView.style.display = 'block';
        }
    };

    const updateNav = (activeId) => {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if(link.id === activeId) {
                link.classList.add('active');
            }
        });
    };

    const setLoginState = (loggedIn) => {
        isLoggedIn = loggedIn;
        if(loggedIn) {
            adminSidebar.classList.remove('hidden');
            adminSidebar.classList.add('md:flex');
            publicHeader.classList.add('hidden');
            showView('admin-dashboard-view');
            updateNav('nav-dashboard');
            renderManageTable();
            renderFacultyProfiles();
            updateStats();
        } else {
            adminSidebar.classList.add('hidden');
            adminSidebar.classList.remove('md:flex');
            publicHeader.classList.remove('hidden');
            showView('public-view');
            renderThesisList(theses);
        }
    };

    // --- EVENT LISTENERS ---
    document.getElementById('admin-login-button').addEventListener('click', () => {
        loginModal.style.display = 'flex';
    });
    
    document.getElementById('close-login-modal').addEventListener('click', () => {
        loginModal.style.display = 'none';
    });

    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulate successful login
        loginModal.style.display = 'none';
        setLoginState(true);
    });
    
    document.getElementById('logout-button').addEventListener('click', () => {
        setLoginState(false);
    });

    document.getElementById('add-new-thesis-button').addEventListener('click', () => {
        document.getElementById('modal-title').textContent = 'Add New Thesis Record';
        document.getElementById('thesis-form').reset();
        thesisFormModal.style.display = 'flex';
    });

    document.getElementById('cancel-thesis-form').addEventListener('click', () => {
        thesisFormModal.style.display = 'none';
    });
    
    document.querySelector('#thesis-form-modal .modal-backdrop').addEventListener('click', () => {
        thesisFormModal.style.display = 'none';
    });
     document.querySelector('#login-modal .modal-backdrop').addEventListener('click', () => {
        loginModal.style.display = 'none';
    });

    document.getElementById('thesis-form').addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulate adding a new thesis
        const newThesis = {
            id: theses.length + 1,
            title: document.getElementById('thesis-title').value,
            authors: document.getElementById('thesis-authors').value,
            year: document.getElementById('thesis-year').value,
            adviser: document.getElementById('thesis-adviser').value,
            status: document.getElementById('thesis-status').value,
            abstract: document.getElementById('thesis-abstract').value,
            location: document.getElementById('physical-location').value,
        };
        theses.push(newThesis);
        renderManageTable();
        updateStats();
        thesisFormModal.style.display = 'none';
    });
    
    document.getElementById('search-input').addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredTheses = theses.filter(thesis => 
            thesis.title.toLowerCase().includes(searchTerm) ||
            thesis.authors.toLowerCase().includes(searchTerm) ||
            thesis.abstract.toLowerCase().includes(searchTerm)
        );
        renderThesisList(filteredTheses);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.currentTarget.id;
            updateNav(targetId);

            if (targetId === 'nav-dashboard') showView('admin-dashboard-view');
            if (targetId === 'nav-manage') showView('manage-theses-view');
            if (targetId === 'nav-faculty') showView('faculty-profiles-view');
        });
    });

    // --- INITIALIZATION ---
    setLoginState(false); // Start in logged-out (public) state
});