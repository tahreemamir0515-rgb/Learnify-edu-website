    // Mobile Navigation Toggle
        const mobileToggle = document.getElementById('mobileToggle');
        const mainNav = document.getElementById('mainNav');
        
        mobileToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            mobileToggle.innerHTML = mainNav.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close mobile menu when clicking a link
        document.querySelectorAll('#mainNav a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
        
        // Hero Slider
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.slider-dot');
        let currentSlide = 0;
        
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            currentSlide = index;
        }
        
        dots.forEach(dot => {
            dot.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                showSlide(index);
            });
        });
        
        // Auto slide change every 5 seconds
        setInterval(() => {
            let nextSlide = (currentSlide + 1) % slides.length;
            showSlide(nextSlide);
        }, 5000);
        
        // Calendar functionality
        const calendarDays = document.getElementById('calendarDays');
        const currentMonthElement = document.getElementById('currentMonth');
        const prevMonthBtn = document.getElementById('prevMonth');
        const nextMonthBtn = document.getElementById('nextMonth');
        const todayBtn = document.getElementById('todayBtn');
        const eventDetails = document.getElementById('eventDetails');
        const selectedDateElement = document.getElementById('selectedDate');
        const eventsList = document.getElementById('eventsList');
        
        let currentDate = new Date();
        let currentYear = currentDate.getFullYear();
        let currentMonth = currentDate.getMonth();
        
        // Sample events data
        const eventsData = {
            '2024-1-15': [
                { title: 'Web Development Workshop', time: '10:00 AM - 12:00 PM', desc: 'Hands-on session on modern web technologies' },
                { title: 'Career Guidance Session', time: '2:00 PM - 4:00 PM', desc: 'Get advice from industry professionals' }
            ],
            '2024-1-20': [
                { title: 'Data Science Seminar', time: '11:00 AM - 1:00 PM', desc: 'Introduction to machine learning algorithms' }
            ],
            '2024-1-25': [
                { title: 'Digital Marketing Masterclass', time: '3:00 PM - 5:00 PM', desc: 'Learn about the latest digital marketing trends' }
            ],
            '2024-2-5': [
                { title: 'UI/UX Design Workshop', time: '9:00 AM - 12:00 PM', desc: 'Design thinking and user experience principles' }
            ],
            '2024-2-10': [
                { title: 'Networking Event', time: '6:00 PM - 8:00 PM', desc: 'Connect with alumni and industry experts' }
            ]
        };
        
        function renderCalendar() {
            calendarDays.innerHTML = '';
            
            const firstDay = new Date(currentYear, currentMonth, 1);
            const lastDay = new Date(currentYear, currentMonth + 1, 0);
            const daysInMonth = lastDay.getDate();
            const startingDay = firstDay.getDay();
            
            // Update month and year display
            const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                               'July', 'August', 'September', 'October', 'November', 'December'];
            currentMonthElement.textContent = `${monthNames[currentMonth]} ${currentYear}`;
            
            // Previous month's days
            const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();
            for (let i = 0; i < startingDay; i++) {
                const dayElement = document.createElement('div');
                dayElement.classList.add('day', 'other-month');
                dayElement.textContent = prevMonthLastDay - startingDay + i + 1;
                calendarDays.appendChild(dayElement);
            }
            
            // Current month's days
            const today = new Date();
            const isToday = (day) => {
                return currentYear === today.getFullYear() && 
                       currentMonth === today.getMonth() && 
                       day === today.getDate();
            };
            
            for (let day = 1; day <= daysInMonth; day++) {
                const dayElement = document.createElement('div');
                dayElement.classList.add('day');
                dayElement.textContent = day;
                
                // Check if today
                if (isToday(day)) {
                    dayElement.classList.add('selected');
                    showEventsForDate(day);
                }
                
                // Check if has events
                const dateKey = `${currentYear}-${currentMonth + 1}-${day}`;
                if (eventsData[dateKey]) {
                    dayElement.classList.add('event');
                }
                
                dayElement.addEventListener('click', () => {
                    document.querySelectorAll('.day').forEach(d => d.classList.remove('selected'));
                    dayElement.classList.add('selected');
                    showEventsForDate(day);
                });
                
                calendarDays.appendChild(dayElement);
            }
            
            // Next month's days
            const totalCells = 42; // 6 rows * 7 columns
            const remainingCells = totalCells - (startingDay + daysInMonth);
            for (let i = 1; i <= remainingCells; i++) {
                const dayElement = document.createElement('div');
                dayElement.classList.add('day', 'other-month');
                dayElement.textContent = i;
                calendarDays.appendChild(dayElement);
            }
        }
        
        function showEventsForDate(day) {
            const dateKey = `${currentYear}-${currentMonth + 1}-${day}`;
            const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                               'July', 'August', 'September', 'October', 'November', 'December'];
            const dateString = `${monthNames[currentMonth]} ${day}, ${currentYear}`;
            
            selectedDateElement.textContent = dateString;
            eventsList.innerHTML = '';
            
            if (eventsData[dateKey]) {
                eventsData[dateKey].forEach(event => {
                    const eventElement = document.createElement('div');
                    eventElement.classList.add('event-item');
                    eventElement.innerHTML = `
                        <h4>${event.title}</h4>
                        <p class="event-date">${event.time}</p>
                        <p>${event.desc}</p>
                    `;
                    eventsList.appendChild(eventElement);
                });
            } else {
                eventsList.innerHTML = '<p>No events scheduled for this date.</p>';
            }
            
            eventDetails.classList.add('active');
        }
        
        prevMonthBtn.addEventListener('click', () => {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            renderCalendar();
        });
        
        nextMonthBtn.addEventListener('click', () => {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            renderCalendar();
        });
        
        todayBtn.addEventListener('click', () => {
            currentDate = new Date();
            currentYear = currentDate.getFullYear();
            currentMonth = currentDate.getMonth();
            renderCalendar();
        });
        
        // Initialize calendar
        renderCalendar();
        
        // Newsletter subscription
        const subscribeBtn = document.getElementById('subscribeBtn');
        const newsletterEmail = document.getElementById('newsletterEmail');
        
        subscribeBtn.addEventListener('click', () => {
            if (newsletterEmail.value && newsletterEmail.value.includes('@')) {
                alert('Thank you for subscribing to our newsletter!');
                newsletterEmail.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
        
        // Back to top button
        const backToTop = document.getElementById('backToTop');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                if (this.getAttribute('href') === '#') return;
                
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            });
        });