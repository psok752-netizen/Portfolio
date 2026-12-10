tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        moul: ['"Moul"', 'serif'],
                        khmer: ['"Kantumruy Pro"', 'sans-serif'],
                        sans: ['"Plus Jakarta Sans"', '"Kantumruy Pro"', 'sans-serif'],
                    },
                    colors: {
                        navy: {
                            950: '#040914',
                            900: '#081226',
                            800: '#0f2042',
                            700: '#173163',
                        },
                        gold: {
                            300: '#fde047',
                            400: '#facc15',
                            500: '#eab308',
                            600: '#ca8a04',
                        }
                    }
                }
            }
        }

// Academic Results Data
        const academicData = {
            year1: {
                title: "លទ្ធផលសិក្សា ឆ្នាំទី១ (Foundation Year)",
                gpa: "2.50 / 4.00",
                rank: "មធ្យម (C+)",
                subjects: [
                    { code: "MA101", name: "Calculus I", credits: 3, score: 61, grade: "C" },
                    { code: "MA102", name: "Calculus II", credits: 3, score: 63, grade: "C" },
                    { code: "ENV101", name: "Environment", credits: 2, score: 60.74, grade: "C" },
                    { code: "I101", name: "Informatics", credits: 2, score: 65.53, grade: "B+" },
                    { code: "MN&AT", name: "Management & Accounting", credits: 3, score: 54.50, grade: "C" },
                    { code: "MKT101", name: "Marketing", credits: 2, score: 90, grade: "A" },
                    { code: "MCN101", name: "Mecanics I", credits: 3, score: 67.49, grade: "C+" },
                    { code: "PH101", name: "Philosophy", credits: 2, score: 65.38, grade: "C+" },
                    { code: "T101", name: "Technical Drawing", credits: 2, score: 80.33, grade: "B+" },
                    { code: "TMD101", name: "Thermodynamics", credits: 3, score: 59.90, grade: "C" },
                ]
            },
            year2: {
                title: "លទ្ធផលសិក្សា ឆ្នាំទី២ (Sophomore Year)",
                gpa: "3.85 / 4.00",
                rank: "ល្អប្រសើរ (A)",
                subjects: [
                    { code: "CS201", name: "Data Structures & Algorithms", credits: 4, score: 90, grade: "A" },
                    { code: "CS202", name: "Web Design (HTML5, CSS3, JavaScript)", credits: 4, score: 96, grade: "A+" },
                    { code: "CS203", name: "Database Management Systems (SQL)", credits: 3, score: 87, grade: "A" },
                    { code: "CS204", name: "Object-Oriented Programming (Java)", credits: 3, score: 86, grade: "A" },
                    { code: "NT201", name: "Computer Networking Basics", credits: 3, score: 82, grade: "B+" }
                ]
            },
            year3: {
                title: "លទ្ធផលសិក្សា ឆ្នាំទី៣ ឆមាសទី១ (Junior Year)",
                gpa: "3.90 / 4.00",
                rank: "ល្អប្រសើរបំផុត (A+)",
                subjects: [
                    { code: "CS301", name: "Full-Stack Web Application Development", credits: 4, score: 95, grade: "A+" },
                    { code: "CS302", name: "Software Engineering & System Analysis", credits: 3, score: 89, grade: "A" },
                    { code: "CS303", name: "Mobile App Development", credits: 3, score: 91, grade: "A" },
                    { code: "CS304", name: "Operating Systems Architecture", credits: 3, score: 85, grade: "A" }
                ]
            }
        };

        // Render Results Table
        function filterResults(yearKey, btnElement) {
            const data = academicData[yearKey];
            if (!data) return;

            // Update active button styling
            if (btnElement) {
                document.querySelectorAll('.result-tab').forEach(btn => {
                    btn.classList.remove('bg-gold-400', 'text-navy-950');
                    btn.classList.add('bg-navy-800', 'text-slate-300');
                });
                btnElement.classList.remove('bg-navy-800', 'text-slate-300');
                btnElement.classList.add('bg-gold-400', 'text-navy-950');
            }

            const tbody = document.getElementById('results-tbody');
            if (yearKey === 'year2' || yearKey === 'year3') {
                document.getElementById('result-title').textContent = 'Coming Soon...';
                document.getElementById('result-gpa').textContent = '';
                document.getElementById('result-rank').textContent = '';
                tbody.innerHTML = `
                    <tr>
                        <td colspan="5" class="py-8 px-5 text-center text-slate-400">Coming Soon...</td>
                    </tr>
                `;
                return;
            }

            document.getElementById('result-title').textContent = data.title;
            document.getElementById('result-gpa').textContent = data.gpa;
            document.getElementById('result-rank').textContent = data.rank;

            tbody.innerHTML = data.subjects.map((sub, index) => `
                <tr class="hover:bg-white/5 transition-colors">
                    <td class="py-3.5 px-5 text-slate-400 font-mono">${index + 1}</td>
                    <td class="py-3.5 px-5 font-medium text-white">
                        <span class="text-xs text-gold-400 font-mono mr-2">[${sub.code}]</span>${sub.name}
                    </td>
                    <td class="py-3.5 px-5 text-center text-slate-300">${sub.credits}</td>
                    <td class="py-3.5 px-5 text-center font-bold text-sky-300">${sub.score}</td>
                    <td class="py-3.5 px-5 text-center">
                        <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold ${sub.grade.includes('A') ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-400/30' : 'bg-sky-500/20 text-sky-300'}">
                            ${sub.grade}
                        </span>
                    </td>
                </tr>
            `).join('');
        }

        // Helper delay function
        const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

        // =========================================================================
        // SEQUENCED ENTRANCE ANIMATION LOGIC (ដំណើរការ Animation តាមលំដាប់)
        // 1. Logo សាលា លោតចេញកណ្តាល -> រត់ទៅឆ្វេងខាងលើ
        // 2. Logo Department លោតចេញកណ្តាល -> រត់ទៅស្តាំខាងលើ
        // 3. អក្សរ "ព្រះរាជាណាចក្រកម្ពុជា" លោតចេញកណ្តាលខាងលើ -> ចុះបន្ទាត់ "ជាតិ សាសនា ព្រះមហាក្សត្រ"
        // =========================================================================
        let isAnimating = false;

        async function runEntranceSequence() {
            if (isAnimating) return;
            isAnimating = true;

            const backToIntroButton = document.getElementById('back-to-intro-button');
            backToIntroButton.classList.add('opacity-0', 'pointer-events-none');

            const stage = document.getElementById('animation-stage');
            const flyingSchool = document.getElementById('flying-school-logo');
            const flyingDept = document.getElementById('flying-dept-logo');
            const targetSchool = document.getElementById('target-school-logo');
            const targetDept = document.getElementById('target-dept-logo');
            const motto1 = document.getElementById('motto-line-1');
            const motto2 = document.getElementById('motto-line-2');
            const mottoDivider = document.getElementById('motto-divider');
            const mainPortfolio = document.getElementById('main-portfolio');

            // Reset visibility states
            targetSchool.style.opacity = '0';
            targetDept.style.opacity = '0';
            motto1.classList.remove('animate-motto-line');
            motto2.classList.remove('animate-motto-line');
            mottoDivider.classList.remove('animate-motto-line');
            motto1.style.opacity = '0';
            motto2.style.opacity = '0';
            mottoDivider.style.opacity = '0';

            // Reveal Main Portfolio container in background
            mainPortfolio.classList.remove('opacity-0', 'pointer-events-none');
            window.scrollTo({ top: 0, behavior: 'instant' });

            stage.classList.remove('hidden');

            // Calculate exact center of screen
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            const startSize = window.innerWidth < 640 ? 110 : 140;

            // --- STEP 1: SCHOOL LOGO POPS IN CENTER & FLIES TO TOP-LEFT ---
            flyingSchool.style.transition = 'none';
            flyingSchool.style.width = `${startSize}px`;
            flyingSchool.style.height = `${startSize}px`;
            flyingSchool.style.left = `${centerX - startSize / 2}px`;
            flyingSchool.style.top = `${centerY - startSize / 2}px`;
            flyingSchool.style.transform = 'scale(0.2)';
            flyingSchool.style.opacity = '0';

            // Force browser reflow
            flyingSchool.offsetHeight;

            // Pop into center
            flyingSchool.style.transition = 'all 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)';
            flyingSchool.style.transform = 'scale(1.1)';
            flyingSchool.style.opacity = '1';

            await wait(650);

            // Get exact target coordinates for Top-Left School Logo
            const schoolRect = targetSchool.getBoundingClientRect();
            flyingSchool.style.transition = 'all 0.85s cubic-bezier(0.22, 1, 0.36, 1)';
            flyingSchool.style.width = `${schoolRect.width}px`;
            flyingSchool.style.height = `${schoolRect.height}px`;
            flyingSchool.style.left = `${schoolRect.left}px`;
            flyingSchool.style.top = `${schoolRect.top}px`;
            flyingSchool.style.transform = 'scale(1)';

            await wait(850);
            targetSchool.style.opacity = '1';
            flyingSchool.style.opacity = '0';

            // --- STEP 2: DEPARTMENT LOGO POPS IN CENTER & FLIES TO TOP-RIGHT ---
            flyingDept.style.transition = 'none';
            flyingDept.style.width = `${startSize}px`;
            flyingDept.style.height = `${startSize}px`;
            flyingDept.style.left = `${centerX - startSize / 2}px`;
            flyingDept.style.top = `${centerY - startSize / 2}px`;
            flyingDept.style.transform = 'scale(0.2)';
            flyingDept.style.opacity = '0';

            flyingDept.offsetHeight;

            // Pop into center
            flyingDept.style.transition = 'all 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)';
            flyingDept.style.transform = 'scale(1.1)';
            flyingDept.style.opacity = '1';

            await wait(650);

            // Get exact target coordinates for Top-Right Department Logo
            const deptRect = targetDept.getBoundingClientRect();
            flyingDept.style.transition = 'all 0.85s cubic-bezier(0.22, 1, 0.36, 1)';
            flyingDept.style.width = `${deptRect.width}px`;
            flyingDept.style.height = `${deptRect.height}px`;
            flyingDept.style.left = `${deptRect.left}px`;
            flyingDept.style.top = `${deptRect.top}px`;
            flyingDept.style.transform = 'scale(1)';

            await wait(850);
            targetDept.style.opacity = '1';
            flyingDept.style.opacity = '0';

            // --- STEP 3: MOTTO LINE 1 ("ព្រះរាជាណាចក្រកម្ពុជា") ---
            motto1.classList.add('animate-motto-line');
            await wait(550);

            // --- STEP 4: NEW LINE MOTTO LINE 2 ("ជាតិ សាសនា ព្រះមហាក្សត្រ") ---
            motto2.classList.add('animate-motto-line');
            await wait(350);
            mottoDivider.classList.add('animate-motto-line');

            await wait(600);
            stage.classList.add('hidden');
            isAnimating = false;
            backToIntroButton.classList.remove('opacity-0', 'pointer-events-none');
        }

        // Event Listeners on DOM Load
        window.addEventListener('DOMContentLoaded', () => {
            // Initialize Year 1 results table
            filterResults('year1');

            const splashScreen = document.getElementById('splash-screen');
            const splashCard = document.getElementById('splash-card');
            const enterBtn = document.getElementById('enter-portfolio-btn');
            const replayBtn = document.getElementById('replay-anim-btn');
            const backToIntroButton = document.getElementById('back-to-intro-button');

            // Click Here Button Handler
            enterBtn.addEventListener('click', async () => {
                splashCard.style.transform = 'scale(0.9) translateY(-20px)';
                splashCard.style.opacity = '0';
                splashScreen.style.opacity = '0';
                splashScreen.style.pointerEvents = 'none';

                await wait(450);
                splashScreen.classList.add('hidden');
                runEntranceSequence();
            });

            backToIntroButton.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'instant' });
                document.getElementById('animation-stage').classList.add('hidden');
                document.getElementById('main-portfolio').classList.add('opacity-0', 'pointer-events-none');
                backToIntroButton.classList.add('opacity-0', 'pointer-events-none');

                splashCard.style.transform = '';
                splashCard.style.opacity = '';
                splashScreen.style.opacity = '1';
                splashScreen.style.pointerEvents = 'auto';
                splashScreen.classList.remove('hidden');
            });

            // Replay Animation Button
            if (replayBtn) {
                replayBtn.addEventListener('click', () => {
                    runEntranceSequence();
                });
            }

            // Live Profile Image Preview Uploader
            const profileUpload = document.getElementById('profile-upload');
            profileUpload.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        document.getElementById('splash-profile-img').src = event.target.result;
                        document.getElementById('hero-profile-img').src = event.target.result;
                    };
                    reader.readAsDataURL(file);
                }
            });

            // Contact Form Submission Feedback
            const contactForm = document.getElementById('contact-form');
            const feedbackBox = document.getElementById('form-feedback');

            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();

                const inputs = contactForm.querySelectorAll('input, textarea');
                const payload = {
                    name: inputs[0]?.value || '',
                    contact: inputs[1]?.value || '',
                    subject: inputs[2]?.value || '',
                    message: inputs[3]?.value || ''
                };

                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.textContent = 'កំពុងផ្ញើ...';

                try {
                    // ផ្ញើទិន្នន័យទៅ Cloudflare Pages Function
                    const response = await fetch(`/send_telegram?ts=${Date.now()}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(payload)
                    });

                    const responseText = await response.text();
                    let result = {};

                    try {
                        result = responseText ? JSON.parse(responseText) : {};
                    } catch {
                        result = {
                            success: false,
                            message: `Server បានតបជា HTTP ${response.status} មិនមែន JSON`
                        };
                    }

                    if (response.ok && result.success) {
                        feedbackBox.textContent = 'សាររបស់អ្នកត្រូវបានផ្ញើដោយជោគជ័យ! សូមអរគុណ។';
                        feedbackBox.classList.remove('hidden');
                        contactForm.reset();
                    } else {
                        alert('មានបញ្ហាក្នុងការផ្ញើសារ៖ ' + (result.message || 'សូមព្យាយាមម្តងទៀត!'));
                    }
                } catch (error) {
                    alert('មិនអាចភ្ជាប់ទៅកាន់ Server បានទេ! ' + (error.message || ''));
                    console.error('Error:', error);
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                    setTimeout(() => {
                        feedbackBox.classList.add('hidden');
                }, 5000);
             }
            });

            const projectCards = document.querySelectorAll('.project-card');
            const projectModal = document.getElementById('project-detail-modal');
            const closeProjectModalButton = document.getElementById('close-project-detail');
            const projectDetailIcon = document.getElementById('project-detail-icon');
            const projectDetailTitle = document.getElementById('project-detail-title');
            const projectDetailDescription = document.getElementById('project-detail-description');
            const projectDetailPlatform = document.getElementById('project-detail-platform');
            const projectDetailTags = document.getElementById('project-detail-tags');
            const projectDetailLink = document.getElementById('project-detail-link');
            let activeProjectCard = null;

            projectCards.forEach((card) => {
                card.addEventListener('click', () => {
                    activeProjectCard = card;
                    projectDetailTitle.textContent = card.dataset.projectTitle;
                    projectDetailDescription.textContent = card.dataset.projectDescription;
                    projectDetailPlatform.textContent = card.dataset.projectPlatform;
                    projectDetailLink.href = card.dataset.projectUrl;

                    const colorClasses = card.dataset.projectColor === 'red'
                        ? 'bg-red-500/10 border-red-400/20 text-red-400'
                        : 'bg-sky-400/10 border-sky-300/20 text-sky-300';
                    projectDetailIcon.className = `flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border text-3xl ${colorClasses}`;
                    const icon = document.createElement('i');
                    icon.className = card.dataset.projectIcon;
                    icon.setAttribute('aria-hidden', 'true');
                    projectDetailIcon.replaceChildren(icon);

                    projectDetailTags.replaceChildren();
                    card.dataset.projectTags.split('|').forEach((tag) => {
                        const tagElement = document.createElement('span');
                        tagElement.className = 'rounded-lg bg-navy-950 px-3 py-1.5 text-xs text-slate-300';
                        tagElement.textContent = tag;
                        projectDetailTags.appendChild(tagElement);
                    });

                    projectModal.showModal();
                    closeProjectModalButton.focus();
                });
            });

            closeProjectModalButton.addEventListener('click', () => {
                projectModal.close();
            });

            projectModal.addEventListener('keydown', (event) => {
                if (event.key === 'Escape') {
                    projectModal.close();
                }
            });

            projectModal.addEventListener('click', (event) => {
                if (event.target === projectModal || event.target === projectModal.firstElementChild) {
                    projectModal.close();
                }
            });

            projectModal.addEventListener('close', () => {
                if (activeProjectCard) {
                    activeProjectCard.focus();
                }
            });


            // Active Navigation Highlight on Scroll
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-link');
            const backToHomeButton = document.getElementById('back-to-home-button');

            window.addEventListener('scroll', () => {
                let current = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop - 130;
                    if (window.scrollY >= sectionTop) {
                        current = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('bg-gold-400', 'text-navy-950');
                    link.classList.add('text-slate-300');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.remove('text-slate-300');
                        link.classList.add('bg-gold-400', 'text-navy-950');
                    }
                });

                const showBackToHome = window.scrollY > 300;
                backToHomeButton.classList.toggle('opacity-0', !showBackToHome);
                backToHomeButton.classList.toggle('pointer-events-none', !showBackToHome);
            });

            window.dispatchEvent(new Event('scroll'));
        });
