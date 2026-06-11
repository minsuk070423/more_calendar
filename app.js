/**
 * Moa Calendar - Core Logic & Rendering
 * Developed for Korea University Student 'Min-seok Kim'
 */

// ==========================================
// 1. Initial Mock Data (2026 Korea University academic & personal calendar)
// ==========================================
const DEFAULT_EVENTS = [
  // 학사일정 (Academic)
  {
    id: "mock-acad-1",
    title: "1학기 기말시험 기간",
    category: "academic",
    start: "2026-06-08T09:00",
    end: "2026-06-12T18:00",
    description: "2026학년도 1학기 최종 성적 평가 시험 기간"
  },
  {
    id: "mock-acad-2",
    title: "2학기 희망강의신청",
    category: "academic",
    start: "2026-06-01T10:00",
    end: "2026-06-05T17:00",
    description: "수강신청 전 관심 과목 미리 담아두는 기간 (포탈 시스템)"
  },
  {
    id: "mock-acad-3",
    title: "하계 계절수업 시작",
    category: "academic",
    start: "2026-06-22T09:00",
    end: "2026-06-22T17:00",
    description: "2026년 여름방학 계절수업 개강일"
  },
  {
    id: "mock-acad-4",
    title: "입실렌티 지.야.의 함성 축제",
    category: "academic",
    start: "2026-05-22T12:00",
    end: "2026-05-22T23:00",
    description: "녹지운동장에서 개최되는 고려대학교 대동제 응원 축제"
  },

  // 강의 일정 (Lecture) - 6월 2째주~3째주 예시
  {
    id: "mock-lect-1",
    title: "일본어음운론 (서관 302호)",
    category: "lecture",
    start: "2026-06-08T10:30",
    end: "2026-06-08T12:00",
    description: "매주 월, 수요일 전공수업 (서관 3층 302호 강의실)"
  },
  {
    id: "mock-lect-2",
    title: "일본어음운론 (서관 302호)",
    category: "lecture",
    start: "2026-06-10T10:30",
    end: "2026-06-10T12:00",
    description: "매주 월, 수요일 전공수업"
  },
  {
    id: "mock-lect-3",
    title: "교양: 미디어와 현대사회",
    category: "lecture",
    start: "2026-06-09T13:30",
    end: "2026-06-09T15:00",
    description: "매주 화, 목요일 일반교양 (미디어관 1층 101호 대강당)"
  },
  {
    id: "mock-lect-4",
    title: "교양: 미디어와 현대사회",
    category: "lecture",
    start: "2026-06-11T13:30",
    end: "2026-06-11T15:00",
    description: "매주 화, 목요일 일반교양"
  },
  {
    id: "mock-lect-5",
    title: "한일번역연습 (서관 415호)",
    category: "lecture",
    start: "2026-06-10T14:00",
    end: "2026-06-10T17:00",
    description: "매주 수요일 전공선택 3시간 연속 강의"
  },

  // 시험 일정 (Exam)
  {
    id: "mock-exam-1",
    title: "일본어음운론 기말고사",
    category: "exam",
    start: "2026-06-10T10:30",
    end: "2026-06-10T12:00",
    description: "범위: 주교재 6장~12장 및 유인물 전체"
  },
  {
    id: "mock-exam-2",
    title: "미디어와 현대사회 기말시험",
    category: "exam",
    start: "2026-06-11T13:30",
    end: "2026-06-11T15:00",
    description: "미디어관 101호 오프라인 지필고사 (객관식 및 서술형)"
  },

  // 약속 / 개인 (Appointment)
  {
    id: "mock-appo-1",
    title: "일어일문학과 종강 파티",
    category: "appointment",
    start: "2026-06-12T18:00",
    end: "2026-06-12T22:00",
    description: "안암동 참살이길 술집 예약 완료. 동기들과 술속 약속!"
  },
  {
    id: "mock-appo-2",
    title: "일문과 학회지 편집회의",
    category: "appointment",
    start: "2026-06-15T14:00",
    end: "2026-06-15T16:00",
    description: "학생회관 4층 세미나실, 이번 학기 자료 취합 논의"
  },
  {
    id: "mock-appo-3",
    title: "동아리 정기 연주회 뒤풀이",
    category: "appointment",
    start: "2026-06-20T19:00",
    end: "2026-06-20T22:30",
    description: "신촌에서 밴드부 부원들과 공연 뒤풀이 모임"
  }
];

// ==========================================
// 2. Global State
// ==========================================
let state = {
  events: [],
  currentDate: new Date(2026, 5, 11), // 2026년 6월 11일 (기본값 설정)
  currentView: "month", // "month" or "week"
  filters: {
    academic: true,
    lecture: true,
    exam: true,
    appointment: true
  },
  selectedCategoryForModal: "academic"
};

// ==========================================
// 3. DOM Elements Cache
// ==========================================
const DOM = {
  themeToggle: document.getElementById("theme-toggle"),
  themeToggleText: document.getElementById("theme-toggle-text"),
  btnOpenAddModal: document.getElementById("btn-open-add-modal"),
  
  // Date Navigation
  calendarTitle: document.getElementById("calendar-title"),
  btnPrevDate: document.getElementById("btn-prev-date"),
  btnTodayDate: document.getElementById("btn-today-date"),
  btnNextDate: document.getElementById("btn-next-date"),
  
  // View Toggle Buttons
  btnMonthMode: document.getElementById("btn-month-mode"),
  btnWeekMode: document.getElementById("btn-week-mode"),
  
  // View Containers
  monthViewContainer: document.getElementById("month-view-container"),
  weekViewContainer: document.getElementById("week-view-container"),
  monthDaysGrid: document.getElementById("month-days-grid"),
  weekDaysColumns: document.getElementById("week-days-columns"),
  
  // Sidebar Upcoming list
  upcomingEventsList: document.getElementById("upcoming-events-list"),
  
  // Filter checkboxes
  filters: {
    academic: document.getElementById("filter-academic"),
    lecture: document.getElementById("filter-lecture"),
    exam: document.getElementById("filter-exam"),
    appointment: document.getElementById("filter-appointment")
  },
  
  // Modal Elements
  eventModal: document.getElementById("event-modal"),
  modalTitle: document.getElementById("modal-title"),
  btnCloseModal: document.getElementById("btn-close-modal"),
  btnCloseModalCancel: document.getElementById("btn-close-modal-cancel"),
  btnDeleteEvent: document.getElementById("btn-delete-event"),
  btnSaveEvent: document.getElementById("btn-save-event"),
  eventForm: document.getElementById("event-form"),
  
  // Modal Fields
  eventId: document.getElementById("event-id"),
  eventTitle: document.getElementById("event-title"),
  categorySelectorContainer: document.getElementById("category-selector-container"),
  eventCategory: document.getElementById("event-category"),
  eventStart: document.getElementById("event-start"),
  eventEnd: document.getElementById("event-end"),
  eventDescription: document.getElementById("event-description")
};

// ==========================================
// 4. Utility Helpers
// ==========================================

// Format Date object to YYYY-MM-DD
function formatDateString(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

// Format Date object to YYYY-MM-DDTHH:MM (for datetime-local inputs)
function formatDatetimeLocalString(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

// Check if two date strings overlap on the same date (ignoring time)
function isSameDay(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate();
}

// Check if a cell date falls within the start and end dates of an event
function isEventOnDay(event, cellDate) {
  const cellStart = new Date(cellDate.getFullYear(), cellDate.getMonth(), cellDate.getDate(), 0, 0, 0);
  const cellEnd = new Date(cellDate.getFullYear(), cellDate.getMonth(), cellDate.getDate(), 23, 59, 59);
  
  const eventStart = new Date(event.start);
  const eventEnd = new Date(event.end);
  
  return eventStart <= cellEnd && eventEnd >= cellStart;
}

// Translate Category values to Korean text labels
function getCategoryLabel(cat) {
  switch(cat) {
    case "academic": return "학사일정";
    case "lecture": return "강의 일정";
    case "exam": return "시험 일정";
    case "appointment": return "약속 / 개인";
    default: return "기타";
  }
}

// Get day name of week
const KOREAN_WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

// ==========================================
// 5. Data & Storage Controllers
// ==========================================
function loadEvents() {
  const stored = localStorage.getItem("moa_events");
  if (stored) {
    state.events = JSON.parse(stored);
  } else {
    state.events = [...DEFAULT_EVENTS];
    saveEvents();
  }
}

function saveEvents() {
  localStorage.setItem("moa_events", JSON.stringify(state.events));
}

// ==========================================
// 6. Rendering Engine
// ==========================================

// Main Draw Function
function render() {
  renderTitle();
  renderUpcomingPanel();
  
  if (state.currentView === "month") {
    DOM.monthViewContainer.classList.add("active");
    DOM.weekViewContainer.classList.remove("active");
    DOM.btnMonthMode.classList.add("active");
    DOM.btnWeekMode.classList.remove("active");
    renderMonthView();
  } else {
    DOM.monthViewContainer.classList.remove("active");
    DOM.weekViewContainer.classList.add("active");
    DOM.btnMonthMode.classList.remove("active");
    DOM.btnWeekMode.classList.add("active");
    renderWeekView();
  }
}

// Render the title header (e.g. "2026년 6월" or "2026년 6월 2째주")
function renderTitle() {
  const year = state.currentDate.getFullYear();
  const month = state.currentDate.getMonth() + 1;
  
  if (state.currentView === "month") {
    DOM.calendarTitle.textContent = `${year}년 ${month}월`;
  } else {
    // Determine which week of the month the currentDate belongs to
    const startOfWeek = getStartOfWeek(state.currentDate);
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    // Simple format showing date range for the week
    const startMonth = startOfWeek.getMonth() + 1;
    const startDate = startOfWeek.getDate();
    const endMonth = endOfWeek.getMonth() + 1;
    const endDate = endOfWeek.getDate();
    
    if (startMonth === endMonth) {
      DOM.calendarTitle.textContent = `${year}년 ${startMonth}월 (주간)`;
    } else {
      DOM.calendarTitle.textContent = `${startMonth}월 ${startDate}일 ~ ${endMonth}월 ${endDate}일`;
    }
  }
}

// Get the starting date of the week (Sunday)
function getStartOfWeek(date) {
  const temp = new Date(date);
  const day = temp.getDay();
  const diff = temp.getDate() - day;
  return new Date(temp.setDate(diff));
}

// Filtered events helper
function getFilteredEvents() {
  return state.events.filter(event => state.filters[event.category]);
}

// 6.1 Month View Renderer
function renderMonthView() {
  DOM.monthDaysGrid.innerHTML = "";
  
  const year = state.currentDate.getFullYear();
  const month = state.currentDate.getMonth();
  
  // First day of current month
  const firstDay = new Date(year, month, 1);
  const startDayOfWeek = firstDay.getDay(); // 0: Sun, 1: Mon, ...
  
  // Total days in current month
  const totalDays = new Date(year, month + 1, 0).getDate();
  
  // Total days in previous month
  const prevMonthTotalDays = new Date(year, month, 0).getDate();
  
  // Cells array for grid (always 42 cells to fit 6-week layout)
  const cells = [];
  
  // 1. Fill previous month's trailing days
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    cells.push({
      date: new Date(year, month - 1, prevMonthTotalDays - i),
      isCurrentMonth: false
    });
  }
  
  // 2. Fill current month's days
  for (let i = 1; i <= totalDays; i++) {
    cells.push({
      date: new Date(year, month, i),
      isCurrentMonth: true
    });
  }
  
  // 3. Fill next month's starting days to complete 42 cells
  let nextMonthDay = 1;
  while (cells.length < 42) {
    cells.push({
      date: new Date(year, month + 1, nextMonthDay++),
      isCurrentMonth: false
    });
  }
  
  const filteredEvents = getFilteredEvents();
  const today = new Date();
  
  // Render cell elements
  cells.forEach(cell => {
    const dayCell = document.createElement("div");
    dayCell.classList.add("day-cell");
    
    if (!cell.isCurrentMonth) {
      dayCell.classList.add("other-month");
    }
    
    if (isSameDay(cell.date, today)) {
      dayCell.classList.add("today");
    }
    
    // Header for date number
    const cellHeader = document.createElement("div");
    cellHeader.classList.add("day-cell-header");
    
    const dayNum = document.createElement("span");
    dayNum.classList.add("day-number");
    dayNum.textContent = cell.date.getDate();
    cellHeader.appendChild(dayNum);
    dayCell.appendChild(cellHeader);
    
    // Events Container
    const eventsContainer = document.createElement("div");
    eventsContainer.classList.add("day-events-container");
    
    // Find events matching this day
    const dayEvents = filteredEvents.filter(event => isEventOnDay(event, cell.date));
    
    // Sort events by starting hour/minute
    dayEvents.sort((a, b) => new Date(a.start) - new Date(b.start));
    
    // Render up to 4 events, show count for more
    const maxVisibleEvents = 3;
    dayEvents.slice(0, maxVisibleEvents).forEach(event => {
      const eventEl = document.createElement("div");
      eventEl.classList.add("event-item");
      eventEl.setAttribute("data-cat", event.category);
      
      // Extract clean start time string (e.g. 10:30) if it's not a full day event
      const timeStr = formatEventTimeSimple(event.start);
      eventEl.textContent = timeStr ? `${timeStr} ${event.title}` : event.title;
      
      eventEl.addEventListener("click", (e) => {
        e.stopPropagation(); // Avoid cell click triggering
        openEditModal(event.id);
      });
      eventsContainer.appendChild(eventEl);
    });
    
    if (dayEvents.length > maxVisibleEvents) {
      const moreLabel = document.createElement("div");
      moreLabel.style.fontSize = "10px";
      moreLabel.style.fontWeight = "700";
      moreLabel.style.color = "var(--text-muted)";
      moreLabel.style.paddingLeft = "8px";
      moreLabel.textContent = `+ ${dayEvents.length - maxVisibleEvents}개 더보기`;
      eventsContainer.appendChild(moreLabel);
    }
    
    dayCell.appendChild(eventsContainer);
    
    // Cell Click -> Open Add Modal for this date
    dayCell.addEventListener("click", () => {
      openAddModal(cell.date);
    });
    
    DOM.monthDaysGrid.appendChild(dayCell);
  });
}

// Helper: Format event start time (e.g. "2026-06-11T13:30" -> "13:30")
function formatEventTimeSimple(dateTimeStr) {
  if (!dateTimeStr.includes("T")) return null;
  const time = dateTimeStr.split("T")[1];
  return time; // returns "HH:MM"
}

// 6.2 Week View Renderer
function renderWeekView() {
  DOM.weekDaysColumns.innerHTML = "";
  
  const startOfWeek = getStartOfWeek(state.currentDate);
  const filteredEvents = getFilteredEvents();
  const today = new Date();
  
  for (let i = 0; i < 7; i++) {
    const cellDate = new Date(startOfWeek);
    cellDate.setDate(startOfWeek.getDate() + i);
    
    const weekColumn = document.createElement("div");
    weekColumn.classList.add("week-column");
    
    const isDayToday = isSameDay(cellDate, today);
    if (isDayToday) {
      weekColumn.classList.add("today");
    }
    
    // Week Header (Day Name & Number)
    const columnHeader = document.createElement("div");
    columnHeader.classList.add("week-column-header");
    
    const dayName = document.createElement("span");
    dayName.classList.add("week-day-name");
    dayName.textContent = KOREAN_WEEKDAYS[i];
    
    // Apply styling colors for weekends in week view header
    if (i === 0) dayName.style.color = "var(--cat-academic)";
    if (i === 6) dayName.style.color = "var(--cat-appointment)";
    
    const dayNumber = document.createElement("span");
    dayNumber.classList.add("week-day-number");
    dayNumber.textContent = cellDate.getDate();
    
    columnHeader.appendChild(dayName);
    columnHeader.appendChild(dayNumber);
    weekColumn.appendChild(columnHeader);
    
    // Events list wrapper for this day
    const dayEventsWrapper = document.createElement("div");
    dayEventsWrapper.classList.add("week-day-events");
    
    // Find events matching this day
    const dayEvents = filteredEvents.filter(event => isEventOnDay(event, cellDate));
    dayEvents.sort((a, b) => new Date(a.start) - new Date(b.start));
    
    if (dayEvents.length === 0) {
      // Empty placeholder
      const emptyMsg = document.createElement("div");
      emptyMsg.style.fontSize = "12px";
      emptyMsg.style.color = "var(--text-muted)";
      emptyMsg.style.textAlign = "center";
      emptyMsg.style.marginTop = "30px";
      emptyMsg.style.fontStyle = "italic";
      emptyMsg.textContent = "일정 없음";
      dayEventsWrapper.appendChild(emptyMsg);
    } else {
      dayEvents.forEach(event => {
        const eventCard = document.createElement("div");
        eventCard.classList.add("week-event-card");
        eventCard.setAttribute("data-cat", event.category);
        
        const cardTitle = document.createElement("span");
        cardTitle.classList.add("week-event-title");
        cardTitle.textContent = event.title;
        
        const cardTime = document.createElement("span");
        cardTime.classList.add("week-event-time");
        
        // Human readable time
        const startT = event.start.split("T")[1] || "00:00";
        const endT = event.end.split("T")[1] || "24:00";
        cardTime.innerHTML = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> ${startT} ~ ${endT}`;
        
        eventCard.appendChild(cardTitle);
        eventCard.appendChild(cardTime);
        
        if (event.description) {
          const cardDesc = document.createElement("span");
          cardDesc.classList.add("week-event-desc");
          cardDesc.textContent = event.description;
          eventCard.appendChild(cardDesc);
        }
        
        eventCard.addEventListener("click", () => {
          openEditModal(event.id);
        });
        
        dayEventsWrapper.appendChild(eventCard);
      });
    }
    
    weekColumn.appendChild(dayEventsWrapper);
    
    // Click on empty space in week column -> add event for this day
    weekColumn.addEventListener("click", (e) => {
      // Check if clicked the container directly (not a card)
      if (e.target === dayEventsWrapper || e.target === weekColumn || e.target.classList.contains("week-column-header")) {
        openAddModal(cellDate);
      }
    });
    
    DOM.weekDaysColumns.appendChild(weekColumn);
  }
}

// 6.3 Render Sidebar Upcoming panel list
function renderUpcomingPanel() {
  DOM.upcomingEventsList.innerHTML = "";
  
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Start of today
  
  // Filter events from today onwards
  const upcomingEvents = state.events.filter(event => {
    const eventEnd = new Date(event.end);
    return eventEnd >= today && state.filters[event.category];
  });
  
  // Sort ascending by start date
  upcomingEvents.sort((a, b) => new Date(a.start) - new Date(b.start));
  
  // Slice to max 5 items
  const displayItems = upcomingEvents.slice(0, 5);
  
  if (displayItems.length === 0) {
    const noEvents = document.createElement("div");
    noEvents.style.fontSize = "13px";
    noEvents.style.color = "var(--text-muted)";
    noEvents.style.padding = "20px 10px";
    noEvents.style.textAlign = "center";
    noEvents.textContent = "다가오는 일정이 없습니다.";
    DOM.upcomingEventsList.appendChild(noEvents);
    return;
  }
  
  displayItems.forEach(event => {
    const card = document.createElement("div");
    card.classList.add("upcoming-card");
    card.setAttribute("data-cat", event.category);
    
    const title = document.createElement("div");
    title.classList.add("upcoming-card-title");
    title.textContent = event.title;
    
    const timeInfo = document.createElement("div");
    timeInfo.classList.add("upcoming-card-time");
    
    // Format: "MM.DD HH:MM"
    const startDate = new Date(event.start);
    const startM = String(startDate.getMonth() + 1).padStart(2, '0');
    const startD = String(startDate.getDate()).padStart(2, '0');
    const startH = String(startDate.getHours()).padStart(2, '0');
    const startMin = String(startDate.getMinutes()).padStart(2, '0');
    
    timeInfo.textContent = `${startM}월 ${startD}일 ${startH}:${startMin} (${getCategoryLabel(event.category)})`;
    
    card.appendChild(title);
    card.appendChild(timeInfo);
    
    card.addEventListener("click", () => {
      openEditModal(event.id);
    });
    
    DOM.upcomingEventsList.appendChild(card);
  });
}

// ==========================================
// 7. Modals Controllers (CRUD Logic)
// ==========================================

// Setup Modal Category Buttons Click
function initCategorySelector() {
  const buttons = DOM.categorySelectorContainer.querySelectorAll(".cat-select-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      // Remove selected class from all
      buttons.forEach(b => b.classList.remove("selected"));
      // Add to clicked
      btn.classList.add("selected");
      // Set hidden field value
      const category = btn.getAttribute("data-cat");
      DOM.eventCategory.value = category;
      state.selectedCategoryForModal = category;
    });
  });
}

// Update Modal category UI to match selected value
function setModalCategoryUI(category) {
  const buttons = DOM.categorySelectorContainer.querySelectorAll(".cat-select-btn");
  buttons.forEach(btn => {
    if (btn.getAttribute("data-cat") === category) {
      btn.classList.add("selected");
    } else {
      btn.classList.remove("selected");
    }
  });
  DOM.eventCategory.value = category;
  state.selectedCategoryForModal = category;
}

// Open modal to Add a new Event
function openAddModal(defaultDate = null) {
  DOM.eventForm.reset();
  DOM.eventId.value = "";
  DOM.modalTitle.textContent = "새 일정 추가";
  DOM.btnDeleteEvent.style.display = "none";
  
  // Set default category
  setModalCategoryUI("academic");
  
  // Set default dates
  const now = new Date();
  let start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours() + 1, 0);
  let end = new Date(start);
  end.setHours(start.getHours() + 1);
  
  if (defaultDate) {
    // Keep clicked date's year/month/date but use current hours
    start = new Date(defaultDate.getFullYear(), defaultDate.getMonth(), defaultDate.getDate(), now.getHours() + 1, 0);
    end = new Date(start);
    end.setHours(start.getHours() + 1);
  }
  
  DOM.eventStart.value = formatDatetimeLocalString(start);
  DOM.eventEnd.value = formatDatetimeLocalString(end);
  
  DOM.eventModal.classList.add("active");
}

// Open modal to Edit existing event
function openEditModal(eventId) {
  const event = state.events.find(e => e.id === eventId);
  if (!event) return;
  
  DOM.eventId.value = event.id;
  DOM.eventTitle.value = event.title;
  setModalCategoryUI(event.category);
  DOM.eventStart.value = event.start;
  DOM.eventEnd.value = event.end;
  DOM.eventDescription.value = event.description || "";
  
  DOM.modalTitle.textContent = "일정 상세 및 수정";
  DOM.btnDeleteEvent.style.display = "block";
  DOM.eventModal.classList.add("active");
}

// Close Modal overlay
function closeModal() {
  DOM.eventModal.classList.remove("active");
}

// Handle Form Submission (Save event)
function handleFormSubmit(e) {
  e.preventDefault();
  
  const id = DOM.eventId.value;
  const title = DOM.eventTitle.value.trim();
  const category = DOM.eventCategory.value;
  const start = DOM.eventStart.value;
  const end = DOM.eventEnd.value;
  const description = DOM.eventDescription.value.trim();
  
  // Simple validation
  if (!title) {
    alert("제목을 입력해 주세요.");
    return;
  }
  
  if (new Date(start) > new Date(end)) {
    alert("종료 일시는 시작 일시보다 빠를 수 없습니다.");
    return;
  }
  
  if (id) {
    // Update Mode
    const index = state.events.findIndex(evt => evt.id === id);
    if (index !== -1) {
      state.events[index] = { id, title, category, start, end, description };
    }
  } else {
    // Add Mode
    const newEvent = {
      id: "event-" + Date.now() + Math.random().toString(36).substr(2, 4),
      title,
      category,
      start,
      end,
      description
    };
    state.events.push(newEvent);
  }
  
  saveEvents();
  closeModal();
  render();
}

// Handle Delete Event
function handleDeleteEvent() {
  const id = DOM.eventId.value;
  if (!id) return;
  
  if (confirm("정말로 이 일정을 삭제하시겠습니까?")) {
    state.events = state.events.filter(e => e.id !== id);
    saveEvents();
    closeModal();
    render();
  }
}

// ==========================================
// 8. Event Listeners Setup
// ==========================================
function setupEventListeners() {
  // Navigation: Prev / Next / Today
  DOM.btnPrevDate.addEventListener("click", () => {
    navigateDate(-1);
  });
  
  DOM.btnNextDate.addEventListener("click", () => {
    navigateDate(1);
  });
  
  DOM.btnTodayDate.addEventListener("click", () => {
    state.currentDate = new Date();
    render();
  });
  
  // View Toggle buttons
  DOM.btnMonthMode.addEventListener("click", () => {
    if (state.currentView !== "month") {
      state.currentView = "month";
      render();
    }
  });
  
  DOM.btnWeekMode.addEventListener("click", () => {
    if (state.currentView !== "week") {
      state.currentView = "week";
      render();
    }
  });
  
  // Modal buttons
  DOM.btnOpenAddModal.addEventListener("click", () => openAddModal());
  DOM.btnCloseModal.addEventListener("click", closeModal);
  DOM.btnCloseModalCancel.addEventListener("click", closeModal);
  DOM.btnDeleteEvent.addEventListener("click", handleDeleteEvent);
  DOM.eventForm.addEventListener("submit", handleFormSubmit);
  
  // Closing modal on overlay click
  DOM.eventModal.addEventListener("click", (e) => {
    if (e.target === DOM.eventModal) {
      closeModal();
    }
  });
  
  // Filter checkboxes
  Object.keys(DOM.filters).forEach(key => {
    DOM.filters[key].addEventListener("change", (e) => {
      state.filters[key] = e.target.checked;
      render();
    });
  });
  
  // Theme Toggle
  DOM.themeToggle.addEventListener("click", toggleTheme);
}

// Date Navigation handler
function navigateDate(direction) {
  if (state.currentView === "month") {
    // Move month
    const currentMonth = state.currentDate.getMonth();
    state.currentDate.setMonth(currentMonth + direction);
  } else {
    // Move week
    const currentDateVal = state.currentDate.getDate();
    state.currentDate.setDate(currentDateVal + (direction * 7));
  }
  render();
}

// ==========================================
// 9. Theme Management
// ==========================================
function initTheme() {
  const savedTheme = localStorage.getItem("moa_theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  
  if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
    document.documentElement.setAttribute("data-theme", "dark");
    updateThemeToggleUI("dark");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    updateThemeToggleUI("light");
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("moa_theme", newTheme);
  updateThemeToggleUI(newTheme);
}

function updateThemeToggleUI(theme) {
  const iconMoon = DOM.themeToggle.querySelector(".icon-moon");
  const iconSun = DOM.themeToggle.querySelector(".icon-sun");
  
  if (theme === "dark") {
    iconMoon.style.display = "none";
    iconSun.style.display = "block";
    DOM.themeToggleText.textContent = "라이트 모드";
  } else {
    iconMoon.style.display = "block";
    iconSun.style.display = "none";
    DOM.themeToggleText.textContent = "다크 모드";
  }
}

// ==========================================
// 10. Application Initialization
// ==========================================
function init() {
  initTheme();
  loadEvents();
  initCategorySelector();
  setupEventListeners();
  render();
}

// Start application
window.addEventListener("DOMContentLoaded", init);
