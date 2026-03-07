// src/js/calendar.js
// Simple calendar and task manager logic for BAY ADMIN PANEL
// Author: Copilot


(function() {
    // Calendar state
    let currentDate = new Date();
    const calendarDays = document.getElementById('calendarDays');
    const currentMonthYear = document.getElementById('currentMonthYear');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const todayBtn = document.getElementById('todayBtn');
    // Removed calendar/list view toggle: always show calendar

    // Schedule modal elements
    const addScheduleModal = document.getElementById('addScheduleModal');
    const scheduleForm = document.getElementById('scheduleForm');
    const scheduleDateInput = document.getElementById('scheduleDate');
    const scheduleTitleInput = document.getElementById('scheduleTitle');
    const scheduleTimeInput = document.getElementById('scheduleTime');
    const scheduleDescInput = document.getElementById('scheduleDesc');
    const saveScheduleBtn = document.getElementById('saveSchedule');

    // Schedules storage (localStorage)
    function getSchedules() {
        return JSON.parse(localStorage.getItem('calendarSchedules') || '{}');
    }
    function saveSchedules(schedules) {
        localStorage.setItem('calendarSchedules', JSON.stringify(schedules));
    }

    // Render calendar days for the current month, with schedules
    function renderCalendar(date) {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDay = firstDay.getDay();
        const daysInMonth = lastDay.getDate();
        const schedules = getSchedules();
        let html = '';
        // Fill blanks for days before the 1st
        for (let i = 0; i < startDay; i++) {
            html += '<div class="calendar-day empty"></div>';
        }
        // Fill days of the month
        for (let d = 1; d <= daysInMonth; d++) {
            const today = new Date();
            const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
            let scheduleHtml = '';
            if (schedules[dateStr] && schedules[dateStr].length) {
                scheduleHtml = '<ul class="calendar-schedules mb-0 ps-2">' +
                    schedules[dateStr].map(ev => `<li class='small'><span class='fw-bold'>${ev.time ? ev.time : ''}</span> ${ev.title}</li>`).join('') +
                    '</ul>';
            }
            html += `<div class="calendar-day${isToday ? ' today' : ''}" data-date="${dateStr}">${d}${scheduleHtml}</div>`;
        }
        calendarDays.innerHTML = html;
        currentMonthYear.textContent = `${date.toLocaleString('default', { month: 'long' })} ${year}`;

        // Add double-click event to each day
        document.querySelectorAll('.calendar-day:not(.empty)').forEach(dayEl => {
            dayEl.ondblclick = function(e) {
                const date = this.getAttribute('data-date');
                openAddScheduleModal(date);
            };
        });
    }

    // Open modal to add schedule
    function openAddScheduleModal(dateStr) {
        if (!addScheduleModal) return;
        scheduleForm.reset();
        scheduleDateInput.value = dateStr;
        // Show modal (Bootstrap 5)
        if (window.bootstrap && bootstrap.Modal) {
            const modal = bootstrap.Modal.getOrCreateInstance(addScheduleModal);
            modal.show();
        } else {
            addScheduleModal.classList.add('show');
            addScheduleModal.style.display = 'block';
        }
    }

    // Save schedule
    if (saveScheduleBtn) {
        saveScheduleBtn.addEventListener('click', function() {
            const dateStr = scheduleDateInput.value;
            const title = scheduleTitleInput.value.trim();
            const time = scheduleTimeInput.value;
            const desc = scheduleDescInput.value.trim();
            if (!title) {
                scheduleTitleInput.focus();
                return;
            }
            const schedules = getSchedules();
            if (!schedules[dateStr]) schedules[dateStr] = [];
            schedules[dateStr].push({ title, time, desc });
            saveSchedules(schedules);
            // Hide modal
            if (window.bootstrap && bootstrap.Modal) {
                const modal = bootstrap.Modal.getOrCreateInstance(addScheduleModal);
                modal.hide();
            } else {
                addScheduleModal.classList.remove('show');
                addScheduleModal.style.display = 'none';
            }
            renderCalendar(currentDate);
        });
    }

    // Navigation
    prevMonthBtn && prevMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar(currentDate);
    });
    nextMonthBtn && nextMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar(currentDate);
    });
    todayBtn && todayBtn.addEventListener('click', function() {
        currentDate = new Date();
        renderCalendar(currentDate);
    });

    // Always show calendar view; no toggle needed
    const calendarView = document.getElementById('calendarView');
    if (calendarView) {
        calendarView.classList.remove('d-none');
    }

    // Initial render
    if (calendarDays && currentMonthYear) {
        renderCalendar(currentDate);
    }
})();
