// Initialize data
        const auditLogs = [
            { user: 'Registrar Office', action: 'Approved clearance for Felizardo Batula', time: '2 minutes ago', icon: '✅' },
            { user: 'Library', action: 'Rejected clearance for Student ID: 2021-00555', time: '15 minutes ago', icon: '❌' },
            { user: 'Treasurer', action: 'Pending review for Carol Egonio', time: '1 hour ago', icon: '⏳' },
            { user: 'Admin', action: 'Added new faculty member', time: '2 hours ago', icon: '➕' },
            { user: 'Dean Office', action: 'Approved batch of 12 clearances', time: '3 hours ago', icon: '✅' }
        ];

        // Initialize bar chart
        const clearanceData = {
            requests: 211,
            pending: 48,
            rejected: 7,
            completed: 156
        };

        function initBarChart() {
            const chart = document.getElementById('barChart');

            const data = [
                { label: 'Requests', value: clearanceData.requests, height: 100 },
                { label: 'Pending', value: clearanceData.pending, height: 40 },
                { label: 'Rejected', value: clearanceData.rejected, height: 15 },
                { label: 'Completed', value: clearanceData.completed, height: 75 }
            ];

            chart.innerHTML = data.map(item => `
                <div class="bar-container">
                    <div class="bar" style="height: ${Math.max(item.height, 20)}px;">
                        <span class="bar-value">${item.value}</span>
                    </div>
                    <div class="bar-label">${item.label}</div>
                </div>
            `).join('');
        }

        // Initialize audit logs
        function initAuditLogs() {
            // Audit logs are now in table format - already rendered in HTML
            console.log('Audit logs initialized');
        }

        // Review student function
        function reviewStudent(id) {
            alert('Reviewing student: ' + id);
        }

        // Switch page function
        function switchPage(pageId) {
            document.querySelectorAll('.page-view').forEach(page => page.classList.remove('active'));
            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                targetPage.classList.add('active');
            }
        }

        // Modal functions
        function openModal(modalId) {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('show');
            }
        }

        function closeModal(modalId) {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.remove('show');
            }
        }

        // Action functions for tables
        function viewFaculty(id) {
            alert('Viewing faculty: ' + id);
        }

        function editFaculty(id) {
            alert('Editing faculty: ' + id);
        }

        function deleteFaculty(id) {
            if (confirm('Are you sure you want to delete this faculty member?')) {
                alert('Faculty deleted: ' + id);
            }
        }

        function viewStudent(id) {
            alert('Viewing student: ' + id);
        }

        function editStudent(id) {
            alert('Editing student: ' + id);
        }

        function deleteStudent(id) {
            if (confirm('Are you sure you want to delete this student?')) {
                alert('Student deleted: ' + id);
            }
        }

        function handleStudentAction(action, id) {
            if (action === 'view') {
                alert('Viewing student: ' + id);
            } else if (action === 'edit') {
                alert('Editing student: ' + id);
            } else if (action === 'delete') {
                if (confirm('Are you sure you want to delete this student?')) {
                    alert('Student deleted: ' + id);
                }
            }
        }

        function openCommentModal(studentId, studentName) {
            document.getElementById('studentId').textContent = studentId;
            document.getElementById('studentName').textContent = studentName;
            openModal('commentModal');
            loadComments(studentId);
        }

        function loadComments(studentId) {
            // Sample comments - in real app, fetch from server
            const sampleComments = {
                '2301436': ['Library clearance required', 'Registrar clearance pending'],
                '2301536': ['Submit scholarship papers', 'Pay tuition fees'],
                '2301636': ['Library book returns', 'ID renewal'],
                '2021-00123': ['Update contact information', 'Submit medical records'],
                '2021-00456': ['Clearance fee payment', 'Submission of documents']
            };

            const commentsContainer = document.getElementById('commentsContainer');
            const comments = sampleComments[studentId] || [];
            
            if (comments.length === 0) {
                commentsContainer.innerHTML = '<p style="color: #666; text-align: center;">No requirements sent yet. Send first requirement below.</p>';
            } else {
                commentsContainer.innerHTML = comments.map((comment, index) => `
                    <div style="background-color: white; padding: 10px; margin-bottom: 8px; border-left: 4px solid #28a745; border-radius: 4px;">
                        <p style="margin: 0; color: #333; font-weight: 500;">✓ ${comment}</p>
                        <small style="color: #999;">Sent by Admin</small>
                    </div>
                `).join('');
            }
        }

        function submitComment(event) {
            event.preventDefault();
            const commentText = document.getElementById('commentText').value;
            const studentId = document.getElementById('studentId').textContent;
            
            if (commentText.trim()) {
                alert('Requirement sent to student ' + studentId + ':\n\n' + commentText);
                document.getElementById('commentForm').reset();
                closeModal('commentModal');
            }
        }

        function viewApprover(id) {
            alert('Viewing approver: ' + id);
        }

        function changeApprover(id) {
            alert('Changing approver: ' + id);
        }

        function exportPDF(id) {
            alert('Exporting PDF for approver: ' + id);
        }

        // Organization functions
        function viewOrganization(id) {
            alert('Viewing organization: ' + id);
        }

        function editOrganization(id) {
            alert('Editing organization: ' + id);
        }

        function deleteOrganization(id) {
            if (confirm('Are you sure you want to delete this organization?')) {
                alert('Organization deleted: ' + id);
            }
        }

        // Update role type visibility
        function updateRoleType(role) {
            const organizationFields = document.getElementById('organizationFields');
            const organizationSelect = document.getElementById('approverOrganizationSelect');
            
            if (role === 'Faculty Adviser') {
                organizationFields.style.display = 'block';
                organizationSelect.required = true;
            } else {
                organizationFields.style.display = 'none';
                organizationSelect.required = false;
            }
        }

        // Email Notification Function
        function sendEmailNotification(recipientEmail, recipientName, type, details) {
            // Create notification message based on type
            let subject, message, htmlContent;
            
            if (type === 'faculty') {
                subject = 'Welcome to Clearance System - Faculty Account Created';
                message = `Dear ${recipientName},\n\nYour faculty account has been successfully created in the Student Clearance System.\n\nAccount Details:\n- Email: ${details.email}\n- Department: ${details.department}\n- Approver Status: ${details.isApprover}\n\nPlease log in to access the system.\n\nBest regards,\nAdmin Portal`;
                htmlContent = `<h2>Welcome to Clearance System</h2><p>Dear ${recipientName},</p><p>Your faculty account has been successfully created.</p><p><strong>Account Details:</strong><br>Email: ${details.email}<br>Department: ${details.department}<br>Approver Status: ${details.isApprover}</p><p>Please log in to access the system.</p>`;
            } else if (type === 'student') {
                subject = 'Welcome to Clearance System - Student Account Created';
                message = `Dear ${recipientName},\n\nYour student account has been successfully created in the Student Clearance System.\n\nAccount Details:\n- Student ID: ${details.studentId}\n- Program: ${details.program}\n- Year Level: ${details.yearLevel}\n\nPlease log in to access the system.\n\nBest regards,\nAdmin Portal`;
                htmlContent = `<h2>Welcome to Clearance System</h2><p>Dear ${recipientName},</p><p>Your student account has been successfully created.</p><p><strong>Account Details:</strong><br>Student ID: ${details.studentId}<br>Program: ${details.program}<br>Year Level: ${details.yearLevel}</p><p>Please log in to access the system.</p>`;
            } else if (type === 'organization') {
                subject = `Student Organization Registered - ${details.organizationName}`;
                message = `Dear ${recipientName},\n\nYour student organization has been successfully registered in the Clearance System.\n\nOrganization Details:\n- Organization: ${details.organizationName}\n- Program: ${details.program}\n- President: ${details.president}\n- Treasurer: ${details.treasurer}\n\nBest regards,\nAdmin Portal`;
                htmlContent = `<h2>Organization Registration Confirmed</h2><p>Dear ${recipientName},</p><p>Your student organization has been successfully registered.</p><p><strong>Organization Details:</strong><br>Organization: ${details.organizationName}<br>Program: ${details.program}<br>President: ${details.president}<br>Treasurer: ${details.treasurer}</p>`;
            }
            
            // Log notification (simulating email sending)
            console.log('📧 Email Notification Sent:', {
                recipient: recipientEmail,
                subject: subject,
                message: message,
                timestamp: new Date().toLocaleString()
            });
            
            // In a real application, this would call a backend API
            // return fetch('/api/send-email', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({
            //         recipient: recipientEmail,
            //         subject: subject,
            //         message: message,
            //         htmlContent: htmlContent,
            //         type: type,
            //         timestamp: new Date().toISOString()
            //     })
            // });
            
            return true;
        }

        // Logout function
        function logout() {
            if (confirm('Are you sure you want to log out?')) {
                alert('You have been logged out successfully.');
                // In a real application, this would redirect to a login page or clear session
                // window.location.href = 'login.html';
            }
        }

        // Filter Functions
        function filterFaculty() {
            const searchTerm = document.getElementById('facultySearch').value.toLowerCase();
            const deptFilter = document.getElementById('facultyDepartmentFilter').value;
            const approverFilter = document.getElementById('facultyApproverFilter').value;
            const rows = document.querySelectorAll('#facultyTableBody tr');
            
            rows.forEach(row => {
                const name = row.cells[1].textContent.toLowerCase();
                const email = row.cells[3].textContent.toLowerCase();
                const dept = row.cells[2].textContent;
                const approver = row.cells[4].textContent;
                
                const nameMatch = name.includes(searchTerm) || email.includes(searchTerm);
                const deptMatch = !deptFilter || dept.includes(deptFilter);
                const approverMatch = !approverFilter || approver.includes(approverFilter);
                
                row.style.display = (nameMatch && deptMatch && approverMatch) ? '' : 'none';
            });
        }

        function filterStudents() {
            const searchTerm = document.getElementById('studentSearch').value.toLowerCase();
            const yearFilter = document.getElementById('studentYearFilter').value;
            const semesterFilter = document.getElementById('studentSemesterFilter').value;
            const courseFilter = document.getElementById('studentCourseFilter').value;
            const statusFilter = document.getElementById('studentStatusFilter').value;
            const rows = document.querySelectorAll('#studentTableBody tr');
            
            rows.forEach(row => {
                if (row.cells.length < 2) return;
                const search = (row.cells[1].textContent + row.cells[2].textContent).toLowerCase();
                const searchMatch = search.includes(searchTerm);
                
                let display = searchMatch;
                if (display) row.style.display = '';
                else row.style.display = 'none';
            });
        }

        function filterPersonalData() {
            const searchTerm = document.getElementById('personalDataSearch').value.toLowerCase();
            const courseFilter = document.getElementById('personalDataCourseFilter').value;
            const yearFilter = document.getElementById('personalDataYearFilter').value;
            const rows = document.querySelectorAll('.data-table tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                const match = text.includes(searchTerm);
                row.style.display = match ? '' : 'none';
            });
        }

        function filterApprovers() {
            const searchTerm = document.getElementById('approverSearch').value.toLowerCase();
            const roleTypeFilter = document.getElementById('approverRoleTypeFilter').value;
            const organizationFilter = document.getElementById('approverOrganizationFilterDropdown').value;
            const statusFilter = document.getElementById('approverStatusFilter').value;
            const rows = document.querySelectorAll('#approverTableBody tr');
            
            rows.forEach(row => {
                const name = row.cells[1].textContent.toLowerCase();
                const org = row.cells[4].textContent;
                const roleType = row.cells[6].textContent;
                const status = row.cells[7].textContent;
                
                const nameMatch = name.includes(searchTerm) || org.toLowerCase().includes(searchTerm);
                const roleMatch = !roleTypeFilter || roleType.includes(roleTypeFilter);
                const orgMatch = !organizationFilter || org.includes(organizationFilter);
                const statusMatch = !statusFilter || status.includes(statusFilter);
                
                row.style.display = (nameMatch && roleMatch && orgMatch && statusMatch) ? '' : 'none';
            });
        }

        function filterOrganizations() {
            const searchTerm = document.getElementById('organizationSearch').value.toLowerCase();
            const programFilter = document.getElementById('organizationProgramFilter').value;
            const sizeFilter = document.getElementById('organizationSizeFilter').value;
            const rows = document.querySelectorAll('#organizationTableBody tr');
            
            rows.forEach(row => {
                const program = row.cells[0].textContent;
                const name = row.cells[1].textContent.toLowerCase();
                const adviser = row.cells[6].textContent.toLowerCase();
                const members = parseInt(row.cells[7].textContent);
                
                const searchMatch = name.includes(searchTerm) || adviser.includes(searchTerm);
                const programMatch = !programFilter || program.includes(programFilter);
                
                let sizeMatch = true;
                if (sizeFilter === 'small') sizeMatch = members < 30;
                else if (sizeFilter === 'medium') sizeMatch = members >= 30 && members <= 45;
                else if (sizeFilter === 'large') sizeMatch = members > 45;
                
                row.style.display = (searchMatch && programMatch && sizeMatch) ? '' : 'none';
            });
        }

        // Initialize on page load
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize bar chart
            initBarChart();
            initAuditLogs();

            // Navigation handling
            document.querySelectorAll('.nav-item').forEach(item => {
                if (!item.querySelector('.chevron')) {
                    item.addEventListener('click', function() {
                        const page = this.dataset.page;
                        switchPage(page);
                        
                        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
                        this.classList.add('active');
                    });
                } else {
                    item.addEventListener('click', function(e) {
                        const page = this.dataset.page;
                        const submenu = document.getElementById(page + 'Submenu');
                        
                        if (submenu) {
                            submenu.classList.toggle('show');
                            this.classList.toggle('expanded');
                        }
                    });
                }
            });

            // Submenu navigation
            document.querySelectorAll('.submenu-item').forEach(item => {
                item.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const action = this.dataset.action;
                    
                    if (action === 'faculty-list') {
                        switchPage('facultyPage');
                    } else if (action === 'add-faculty') {
                        openModal('addFacultyModal');
                    } else if (action === 'student-clearance') {
                        switchPage('studentPage');
                    } else if (action === 'student-personal') {
                        switchPage('studentPersonalPage');
                    } else if (action === 'add-student') {
                        openModal('addStudentModal');
                    } else if (action === 'approver-list') {
                        switchPage('approverPage');
                    } else if (action === 'add-approver') {
                        openModal('addApproverModal');
                    } else if (action === 'profile' || action === 'update-clearance') {
                        switchPage('settingsPage');
                    } else if (action === 'organization-list') {
                        switchPage('organizationPage');
                    } else if (action === 'add-organization') {
                        openModal('addOrganizationModal');
                    }
                });
            });

            // Checkbox functionality
            document.getElementById('selectAll')?.addEventListener('change', function() {
                const checkboxes = document.querySelectorAll('.row-checkbox');
                checkboxes.forEach(cb => cb.checked = this.checked);
            });

            // Individual checkbox handling
            document.querySelectorAll('.row-checkbox').forEach(checkbox => {
                checkbox.addEventListener('change', function() {
                    const allChecked = Array.from(document.querySelectorAll('.row-checkbox')).every(cb => cb.checked);
                    const selectAll = document.getElementById('selectAll');
                    if (selectAll) selectAll.checked = allChecked;
                });
            });

            // Form submissions
            document.getElementById('addFacultyForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const fullName = this.querySelector('input[placeholder="Enter full name"]').value;
                const department = this.querySelector('select').value;
                const email = this.querySelector('input[type="email"]').value;
                const isApprover = this.querySelectorAll('select')[2].value;
                
                // Send email notification
                sendEmailNotification(email, fullName, 'faculty', {
                    email: email,
                    department: department,
                    isApprover: isApprover === 'yes' ? 'Yes' : 'No'
                });
                
                alert('Faculty added successfully!\n📧 Notification email sent to: ' + email);
                closeModal('addFacultyModal');
                this.reset();
            });

            document.getElementById('addStudentForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const studentId = this.querySelector('input[placeholder="2024-00001"]').value;
                const fullName = this.querySelector('input[placeholder="Enter full name"]').value;
                const yearLevel = this.querySelectorAll('select')[0].value;
                const program = this.querySelectorAll('select')[2].value;
                const email = this.querySelector('input[type="email"]').value;
                
                // Send email notification
                sendEmailNotification(email, fullName, 'student', {
                    studentId: studentId,
                    program: program,
                    yearLevel: yearLevel + ' Year'
                });
                
                alert('Student added successfully!\n📧 Notification email sent to: ' + email);
                closeModal('addStudentModal');
                this.reset();
            });

            document.getElementById('addApproverForm').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Approver added successfully!');
                closeModal('addApproverModal');
                this.reset();
            });

            document.getElementById('profileForm').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Profile updated successfully!');
            });

            document.getElementById('clearanceConfigForm').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Clearance configuration updated successfully!');
            });

            document.getElementById('addOrganizationForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const program = this.querySelector('select').value;
                const organizationName = this.querySelector('input[placeholder="e.g., DIGITS Organization"]').value;
                const president = this.querySelector('input[placeholder="Enter student president name"]').value;
                const vicePresident = this.querySelector('input[placeholder="Enter student vice president name"]').value;
                const treasurer = this.querySelector('input[placeholder="Enter student treasurer name"]').value;
                const secretary = this.querySelector('input[placeholder="Enter student secretary name"]').value;
                const adviser = this.querySelector('input[placeholder="Enter faculty adviser name"]').value;
                const totalMembers = this.querySelector('input[type="number"]').value;
                
                // Send notification emails to key officers
                // Note: In real system, you'd fetch actual emails from database
                sendEmailNotification('president@example.com', president, 'organization', {
                    organizationName: organizationName,
                    program: program,
                    president: president,
                    treasurer: treasurer
                });
                
                sendEmailNotification('treasurer@example.com', treasurer, 'organization', {
                    organizationName: organizationName,
                    program: program,
                    president: president,
                    treasurer: treasurer
                });
                
                sendEmailNotification('adviser@example.com', adviser, 'organization', {
                    organizationName: organizationName,
                    program: program,
                    president: president,
                    treasurer: treasurer
                });
                
                alert('Organization added successfully!\n📧 Notification emails sent to:\n- ' + president + '\n- ' + treasurer + '\n- ' + adviser);
                closeModal('addOrganizationModal');
                this.reset();
            });

            // Search functionality
            document.getElementById('menuSearch').addEventListener('input', function(e) {
                const searchTerm = e.target.value.toLowerCase();
                document.querySelectorAll('.nav-item, .submenu-item').forEach(item => {
                    const text = item.textContent.toLowerCase();
                    if (text.includes(searchTerm)) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });

            // Close modal when clicking outside
            window.addEventListener('click', function(e) {
                if (e.target.classList.contains('modal')) {
                    e.target.classList.remove('show');
                }
            });
        });