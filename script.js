(function () {
      const DEFAULT_CAMPUS = "images/campus-hero.jpg";
      const DEFAULT_LIBRARY = "images/library.jpg";
      const DEFAULT_HALL = "images/seminar-hall.jpg";
      const STORAGE_KEY = "ngc_english_dept_portal_v2";

      const DEFAULT_DATA = {
        adminAuth: {
          username: "admin",
          password: "ngcenglish2026"
        },
        settings: {
          notice: "Welcome to the Department of English web portal — Students may upload their portraits directly from their profile card, and administrators can manage slides, Chairman info, and all records.",
          aboutImg: DEFAULT_LIBRARY,
          slides: [
            {
              id: "sl-1",
              image: DEFAULT_CAMPUS,
              caption: "A distinguished center for English literature, linguistics, and critical inquiry since 1963 — offering B.A. (Honours) and M.A. programs."
            },
            {
              id: "sl-2",
              image: DEFAULT_LIBRARY,
              caption: "Explore classic literature, modern theory, and scholarly research in an inspiring academic environment dedicated to intellectual growth."
            },
            {
              id: "sl-3",
              image: DEFAULT_HALL,
              caption: "Fostering eloquence, literary debate, and academic excellence through seminars, workshops, and dedicated faculty mentorship."
            }
          ],
          chairman: {
            name: "Md. Houmayoon Kabir",
            designation: "Associate Professor & Chairman",
            qualification: "Masters (English)",
            message: "It is my privilege to welcome students, scholars, and visitors to the Department of English at Noakhali Government College. Rooted in our college motto 'Education is Light,' our department strives to cultivate intellectual curiosity, linguistic mastery, and human values. Whether pursuing Honours or Masters studies, we invite every student to embrace literature as a lifelong path toward wisdom and leadership.",
            photo: ""
          }
        },
        teachers: [
          {
            id: "t-1",
            teacherId: "ENG-T-01",
            name: "Md. Houmayoon Kabir",
            designation: "Associate Professor",
            qualification: "Masters (English)",
            role: "Chairman / Head of Department",
            photo: ""
          },
          {
            id: "t-2",
            teacherId: "ENG-T-02",
            name: "Md. Kamrul Hasan",
            designation: "Assistant Professor",
            qualification: "MA (English)",
            role: "",
            photo: ""
          },
          {
            id: "t-3",
            teacherId: "ENG-T-03",
            name: "Dilruba Fatima Bristy",
            designation: "Lecturer",
            qualification: "MA (English)",
            role: "",
            photo: ""
          },
          {
            id: "t-4",
            teacherId: "ENG-T-04",
            name: "Md. Hatem Ali",
            designation: "Lecturer",
            qualification: "Masters (English)",
            role: "",
            photo: ""
          },
          {
            id: "t-5",
            teacherId: "ENG-T-05",
            name: "Shahadath Hossain",
            designation: "Lecturer",
            qualification: "Masters (English)",
            role: "",
            photo: ""
          }
        ],
        students: [
          {
            id: "s-1",
            studentId: "ENG-23-001",
            name: "Tanvir Ahmed (Sample)",
            fatherName: "Md. Rafiqul Islam",
            motherName: "Mrs. Salma Begum",
            program: "Honours",
            session: "2023-24",
            classYear: "1st Year",
            regNo: "23211000101",
            roll: "101",
            bloodGroup: "O+",
            phone: "",
            photo: ""
          },
          {
            id: "s-2",
            studentId: "ENG-22-014",
            name: "Farhana Akter (Sample)",
            fatherName: "Md. Abul Kalam",
            motherName: "Nasrin Akter",
            program: "Honours",
            session: "2022-23",
            classYear: "2nd Year",
            regNo: "22211000414",
            roll: "114",
            bloodGroup: "A+",
            phone: "",
            photo: ""
          },
          {
            id: "s-3",
            studentId: "ENG-21-027",
            name: "Sadman Sakib (Sample)",
            fatherName: "Md. Mizanur Rahman",
            motherName: "Rabeya Khatun",
            program: "Honours",
            session: "2021-22",
            classYear: "3rd Year",
            regNo: "21211000827",
            roll: "127",
            bloodGroup: "B+",
            phone: "",
            photo: ""
          },
          {
            id: "s-4",
            studentId: "ENG-M-23-005",
            name: "Nusrat Jahan (Sample)",
            fatherName: "Md. Harunur Rashid",
            motherName: "Fatema Begum",
            program: "Masters",
            session: "2023-24",
            classYear: "Masters Final",
            regNo: "23311000205",
            roll: "205",
            bloodGroup: "AB+",
            phone: "",
            photo: ""
          },
          {
            id: "s-5",
            studentId: "ENG-M-22-012",
            name: "Ariful Islam (Sample)",
            fatherName: "Md. Delowar Hossain",
            motherName: "Monowara Begum",
            program: "Masters",
            session: "2022-23",
            classYear: "Masters Final",
            regNo: "22311000312",
            roll: "212",
            bloodGroup: "O-",
            phone: "",
            photo: ""
          }
        ],
        staff: [
          {
            id: "st-1",
            staffId: "ENG-S-01",
            name: "Md. Jasim Uddin (Sample)",
            designation: "Office Assistant",
            phone: "",
            photo: ""
          },
          {
            id: "st-2",
            staffId: "ENG-S-02",
            name: "Abdul Karim (Sample)",
            designation: "Seminar Attendant",
            phone: "",
            photo: ""
          }
        ]
      };

      function clone(obj) {
        return JSON.parse(JSON.stringify(obj));
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return clone(DEFAULT_DATA);
          const parsed = JSON.parse(raw);
          if (!parsed.adminAuth || !parsed.adminAuth.username || !parsed.adminAuth.password) {
            parsed.adminAuth = clone(DEFAULT_DATA.adminAuth);
          }
          if (!parsed.settings) parsed.settings = clone(DEFAULT_DATA.settings);
          if (!Array.isArray(parsed.settings.slides) || parsed.settings.slides.length === 0) {
            parsed.settings.slides = clone(DEFAULT_DATA.settings.slides);
          }
          if (!parsed.settings.chairman) {
            parsed.settings.chairman = clone(DEFAULT_DATA.settings.chairman);
          }
          if (!Array.isArray(parsed.teachers)) parsed.teachers = clone(DEFAULT_DATA.teachers);
          if (!Array.isArray(parsed.students)) parsed.students = clone(DEFAULT_DATA.students);
          if (!Array.isArray(parsed.staff)) parsed.staff = clone(DEFAULT_DATA.staff);
          return parsed;
        } catch (e) {
          return clone(DEFAULT_DATA);
        }
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
          showToast("Warning: Image size exceeded browser storage limit. Please use smaller images.", true);
        }
      }

      let state = loadState();
      let teacherFilterDesig = "All";
      let studentProgramFilter = "All";
      let studentViewMode = "card";
      let studentTempPhoto = "";
      let teacherTempPhoto = "";
      let staffTempPhoto = "";
      let chairmanTempPhoto = state.settings.chairman.photo || "";
      let pendingConfirmCallback = null;
      const ADMIN_SESSION_KEY = "ngc_english_admin_logged_in_v1";
      let isAdminLoggedIn = false;
      try {
        isAdminLoggedIn = sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
      } catch (e) {}

      function updateAdminAuthUI() {
        const gate = document.getElementById("adminLoginGate");
        const ws = document.getElementById("adminWorkspace");
        const logoutBtn = document.getElementById("adminLogoutBtn");
        if (!gate || !ws || !logoutBtn) return;
        gate.classList.toggle("hidden", isAdminLoggedIn);
        ws.classList.toggle("hidden", !isAdminLoggedIn);
        logoutBtn.classList.toggle("hidden", !isAdminLoggedIn);
        const userField = document.getElementById("credNewUser");
        if (userField && state.adminAuth) userField.value = state.adminAuth.username;
      }

      // Slideshow state
      let currentSlideIdx = 0;
      let slideAutoplay = true;
      let slideTimer = null;

      function esc(str) {
        return String(str == null ? "" : str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }

      function initials(name) {
        const clean = String(name || "?").replace(/\(.*?\)/g, "").replace(/^(Md\.|Mrs\.|Mr\.|Dr\.|Prof\.)\s*/i, "").trim();
        const parts = clean.split(/\s+/).filter(Boolean);
        if (parts.length === 0) return "EN";
        if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
        return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
      }

      function avatarMarkup(photo, name, sizeClass, bgClass) {
        if (photo) {
          return `<img src="${photo}" alt="${esc(name)}" class="${sizeClass} rounded-full object-cover border-2 border-[#D9BE82] shrink-0" />`;
        }
        return `<div class="${sizeClass} rounded-full ${bgClass || "bg-[#13293D] text-[#E8CFA0]"} border-2 border-[#D9BE82]/70 flex items-center justify-center font-serif-classic font-bold shrink-0">${esc(initials(name))}</div>`;
      }

      function showToast(msg, isError) {
        const toast = document.getElementById("toast");
        document.getElementById("toastText").textContent = msg;
        toast.style.borderLeftColor = isError ? "#EF4444" : "#B8924A";
        toast.classList.remove("hidden");
        clearTimeout(window.__toastTimer);
        window.__toastTimer = setTimeout(() => toast.classList.add("hidden"), 3200);
      }

      function askConfirm(title, message, onOk) {
        document.getElementById("confirmTitle").textContent = title;
        document.getElementById("confirmMessage").textContent = message;
        pendingConfirmCallback = onOk;
        const modal = document.getElementById("confirmModal");
        modal.classList.remove("hidden");
        modal.classList.add("flex");
      }

      function closeConfirm() {
        const modal = document.getElementById("confirmModal");
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        pendingConfirmCallback = null;
      }

      function refreshIcons() {
        if (window.lucide && typeof window.lucide.createIcons === "function") {
          window.lucide.createIcons();
        }
      }

      function readImageFile(file, callback) {
        if (!file) return;
        if (!file.type.startsWith("image/")) {
          showToast("Please select a valid image file.", true);
          return;
        }
        const reader = new FileReader();
        reader.onload = function (ev) {
          callback(ev.target.result);
        };
        reader.readAsDataURL(file);
      }

      // Hero Motion Slideshow
      function renderHeroSlides() {
        const slides = state.settings.slides;
        if (currentSlideIdx >= slides.length) currentSlideIdx = 0;
        const wrap = document.getElementById("heroSlidesContainer");
        const dots = document.getElementById("heroSlideDots");

        wrap.innerHTML = slides.map((sl, i) => `
          <div class="hero-slide ${i === currentSlideIdx ? "active" : ""} ${!slideAutoplay ? "paused" : ""}" data-slide-index="${i}">
            <img src="${sl.image}" alt="Department Campus Slide ${i + 1}" />
          </div>
        `).join("");

        dots.innerHTML = slides.map((_, i) => `
          <button data-goto-slide="${i}" aria-label="Go to slide ${i + 1}" class="h-2 rounded-full transition-all ${i === currentSlideIdx ? "w-6 bg-[#D9BE82]" : "w-2 bg-white/45 hover:bg-white/80"}"></button>
        `).join("");

        const cap = document.getElementById("heroSlideCaption");
        if (slides[currentSlideIdx]) {
          cap.textContent = slides[currentSlideIdx].caption || "";
        }
      }

      function goToSlide(idx) {
        const slides = state.settings.slides;
        if (!slides.length) return;
        currentSlideIdx = (idx + slides.length) % slides.length;
        const slideEls = document.querySelectorAll("#heroSlidesContainer .hero-slide");
        slideEls.forEach((el, i) => {
          const isActive = i === currentSlideIdx;
          el.classList.toggle("active", isActive);
          el.classList.toggle("paused", !slideAutoplay);
          if (isActive) {
            const img = el.querySelector("img");
            if (img) {
              img.style.animation = "none";
              void img.offsetHeight;
              img.style.animation = "";
            }
          }
        });
        const dots = document.querySelectorAll("#heroSlideDots button");
        dots.forEach((d, i) => {
          d.className = "h-2 rounded-full transition-all " + (i === currentSlideIdx ? "w-6 bg-[#D9BE82]" : "w-2 bg-white/45 hover:bg-white/80");
        });
        const cap = document.getElementById("heroSlideCaption");
        cap.style.opacity = "0";
        setTimeout(() => {
          if (slides[currentSlideIdx]) cap.textContent = slides[currentSlideIdx].caption || "";
          cap.style.opacity = "1";
        }, 180);
      }

      function startSlideshowTimer() {
        clearInterval(slideTimer);
        if (slideAutoplay && state.settings.slides.length > 1) {
          slideTimer = setInterval(() => {
            goToSlide(currentSlideIdx + 1);
          }, 5500);
        }
      }

      function renderAdminSlides() {
        const grid = document.getElementById("adminSlidesGrid");
        const slides = state.settings.slides;
        grid.innerHTML = slides.map((sl, idx) => `
          <div class="rounded-xl border border-[#D5CCB4] bg-white overflow-hidden flex flex-col">
            <div class="relative h-36 bg-[#0D1E2E]">
              <img src="${sl.image}" alt="Slide ${idx + 1}" class="w-full h-full object-cover" />
              <span class="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#0D1E2E]/75 text-[#F3DFB4] text-[11px] font-bold">Slide ${idx + 1}</span>
            </div>
            <div class="p-3 space-y-2.5 flex-1 flex flex-col justify-between">
              <p class="text-xs text-[#3E4C59] line-clamp-2">${esc(sl.caption || "No caption")}</p>
              <div class="flex items-center justify-between gap-2 pt-2 border-t border-[#F2ECE0]">
                <label class="px-2.5 py-1 rounded bg-[#EBF2F7] text-[#13293D] text-xs font-semibold hover:bg-[#13293D] hover:text-white cursor-pointer transition">
                  Change Image
                  <input type="file" accept="image/*" class="hidden" data-replace-slide="${esc(sl.id)}" />
                </label>
                <button type="button" data-del-slide="${esc(sl.id)}" class="px-2.5 py-1 rounded bg-[#FDF2F4] text-[#7A1E2B] text-xs font-semibold hover:bg-[#7A1E2B] hover:text-white transition">Delete</button>
              </div>
            </div>
          </div>
        `).join("");
      }

      // Navigation
      function navigateTo(view) {
        const valid = ["home", "about", "teachers", "students", "staff", "admin"];
        if (!valid.includes(view)) view = "home";

        valid.forEach((v) => {
          const el = document.getElementById("view-" + v);
          if (el) el.classList.toggle("hidden", v !== view);
        });

        document.querySelectorAll(".nav-pill").forEach((btn) => {
          btn.classList.toggle("active", btn.getAttribute("data-nav") === view);
        });

        document.getElementById("mobileMenu").classList.add("hidden");
        try {
          if (window.location.hash !== "#/" + view) {
            history.replaceState(null, "", "#/" + view);
          }
        } catch (e) {}
        window.scrollTo({ top: 0, behavior: "smooth" });
        renderAll();
      }

      function switchAdminTab(tabName) {
        document.querySelectorAll(".tab-btn").forEach((btn) => {
          btn.classList.toggle("active", btn.getAttribute("data-atab") === tabName);
          btn.classList.toggle("text-[#13293D]", btn.getAttribute("data-atab") !== tabName);
        });
        document.querySelectorAll(".admin-panel").forEach((panel) => {
          panel.classList.toggle("hidden", panel.id !== "admin-tab-" + tabName);
        });
        refreshIcons();
      }

      // Render Settings, Chairman & Stats
      function renderSettingsAndStats() {
        document.getElementById("noticeBannerText").textContent = state.settings.notice || "";
        document.getElementById("aboutLibraryImg").src = state.settings.aboutImg || DEFAULT_LIBRARY;
        document.getElementById("settingAboutPreview").src = state.settings.aboutImg || DEFAULT_LIBRARY;
        document.getElementById("settingNoticeInput").value = state.settings.notice || "";

        const ch = state.settings.chairman;
        document.getElementById("homeChairmanAvatar").innerHTML = avatarMarkup(ch.photo, ch.name, "w-28 h-28 sm:w-32 sm:h-32 text-3xl", "bg-[#7A1E2B] text-[#F3DFB4]");
        document.getElementById("homeChairmanName").textContent = ch.name;
        document.getElementById("homeChairmanDesig").textContent = ch.designation;
        document.getElementById("homeChairmanQual").textContent = ch.qualification || "";
        document.getElementById("homeChairmanMessage").textContent = `"${ch.message}"`;
        document.getElementById("aboutChairmanCell").textContent = `${ch.name} (${ch.designation})`;

        // Sync Admin Chairman Form
        document.getElementById("chName").value = ch.name;
        document.getElementById("chDesig").value = ch.designation;
        document.getElementById("chQual").value = ch.qualification || "";
        document.getElementById("chMessage").value = ch.message;
        document.getElementById("chPhotoPreviewWrap").innerHTML = avatarMarkup(chairmanTempPhoto, ch.name, "w-16 h-16 text-xl", "bg-[#7A1E2B] text-[#F3DFB4]");

        // Stats
        const honoursCount = state.students.filter((s) => s.program === "Honours").length;
        const mastersCount = state.students.filter((s) => s.program === "Masters").length;
        document.getElementById("statTeachers").textContent = state.teachers.length;
        document.getElementById("statHonours").textContent = honoursCount;
        document.getElementById("statMasters").textContent = mastersCount;
        document.getElementById("statStaff").textContent = state.staff.length;
      }

      function renderHomeTeachers() {
        const grid = document.getElementById("homeTeachersGrid");
        const list = state.teachers.slice(0, 3);
        grid.innerHTML = list.map((t) => `
          <div class="heritage-card rounded-xl p-5 flex items-center gap-4 cursor-pointer" data-open-teacher="${esc(t.id)}">
            ${avatarMarkup(t.photo, t.name, "w-16 h-16 text-lg", "bg-[#13293D] text-[#E8CFA0]")}
            <div class="min-w-0">
              <div class="text-[11px] font-bold uppercase tracking-wider text-[#7A1E2B]">${esc(t.designation)}</div>
              <h3 class="font-serif-classic font-bold text-[#13293D] truncate mt-0.5">${esc(t.name)}</h3>
              <p class="text-xs text-[#52606D] mt-0.5">${esc(t.qualification || t.teacherId)}</p>
              ${t.role ? `<span class="inline-block mt-1.5 text-[11px] px-2 py-0.5 rounded bg-[#F6EFE2] text-[#7A5819] border border-[#E5D1A8] font-medium">${esc(t.role)}</span>` : ""}
            </div>
          </div>
        `).join("");
      }

      function renderTeachers() {
        const q = (document.getElementById("teacherSearchInput").value || "").trim().toLowerCase();
        const filtered = state.teachers.filter((t) => {
          const matchDesig = teacherFilterDesig === "All" || t.designation === teacherFilterDesig;
          const matchQ = !q ||
            t.name.toLowerCase().includes(q) ||
            t.designation.toLowerCase().includes(q) ||
            (t.teacherId || "").toLowerCase().includes(q) ||
            (t.role || "").toLowerCase().includes(q);
          return matchDesig && matchQ;
        });

        const grid = document.getElementById("teachersGrid");
        const empty = document.getElementById("teachersEmpty");
        if (filtered.length === 0) {
          grid.innerHTML = "";
          empty.classList.remove("hidden");
          return;
        }
        empty.classList.add("hidden");
        grid.innerHTML = filtered.map((t) => `
          <div class="heritage-card rounded-2xl p-6 text-center flex flex-col items-center cursor-pointer" data-open-teacher="${esc(t.id)}">
            ${avatarMarkup(t.photo, t.name, "w-24 h-24 text-2xl", "bg-[#13293D] text-[#E8CFA0]")}
            <span class="mt-4 px-3 py-0.5 rounded-full text-[11px] font-bold bg-[#FDF2F4] text-[#7A1E2B] border border-[#F3CBD1]">${esc(t.designation)}</span>
            <h3 class="font-serif-classic text-lg font-bold text-[#13293D] mt-2">${esc(t.name)}</h3>
            ${t.role ? `<p class="text-xs font-semibold text-[#8A6721] mt-1">${esc(t.role)}</p>` : ""}
            <p class="text-xs text-[#52606D] mt-1.5">${esc(t.qualification || "Department of English")}</p>
            <div class="mt-4 pt-3 border-t border-[#E5DEC9] w-full flex items-center justify-between text-xs text-[#52606D]">
              <span>ID: <strong class="text-[#13293D]">${esc(t.teacherId)}</strong></span>
              <span class="text-[#7A1E2B] font-semibold">View Profile →</span>
            </div>
          </div>
        `).join("");
      }

      function populateSessionFilter() {
        const select = document.getElementById("studentSessionFilter");
        const prev = select.value || "All";
        const sessions = Array.from(new Set(state.students.map((s) => s.session).filter(Boolean))).sort().reverse();
        select.innerHTML = `<option value="All">All Sessions</option>` +
          sessions.map((ses) => `<option value="${esc(ses)}">${esc(ses)}</option>`).join("");
        if (sessions.includes(prev) || prev === "All") select.value = prev;
      }

      function renderStudents() {
        populateSessionFilter();
        const q = (document.getElementById("studentSearchInput").value || "").trim().toLowerCase();
        const ses = document.getElementById("studentSessionFilter").value;
        const blood = document.getElementById("studentBloodFilter").value;

        const filtered = state.students.filter((s) => {
          const matchProg = studentProgramFilter === "All" || s.program === studentProgramFilter;
          const matchSes = ses === "All" || s.session === ses;
          const matchBlood = blood === "All" || s.bloodGroup === blood;
          const matchQ = !q ||
            (s.studentId || "").toLowerCase().includes(q) ||
            (s.regNo || "").toLowerCase().includes(q) ||
            (s.roll || "").toLowerCase().includes(q) ||
            (s.name || "").toLowerCase().includes(q) ||
            (s.fatherName || "").toLowerCase().includes(q);
          return matchProg && matchSes && matchBlood && matchQ;
        });

        document.getElementById("studentCountLabel").textContent = `Showing: ${filtered.length} student${filtered.length === 1 ? "" : "s"}`;

        const cardWrap = document.getElementById("studentsCardContainer");
        const tableWrap = document.getElementById("studentsTableContainer");
        const tableBody = document.getElementById("studentsTableBody");
        const empty = document.getElementById("studentsEmpty");

        if (filtered.length === 0) {
          cardWrap.innerHTML = "";
          tableBody.innerHTML = "";
          cardWrap.classList.add("hidden");
          tableWrap.classList.add("hidden");
          empty.classList.remove("hidden");
          return;
        }

        empty.classList.add("hidden");
        if (studentViewMode === "card") {
          cardWrap.classList.remove("hidden");
          tableWrap.classList.add("hidden");
          cardWrap.innerHTML = filtered.map((s) => {
            const pClass = s.program === "Honours" ? "program-badge-hons" : "program-badge-masters";
            return `
              <div class="heritage-card rounded-2xl p-5 flex flex-col justify-between cursor-pointer" data-open-student="${esc(s.id)}">
                <div class="flex items-start gap-4">
                  ${avatarMarkup(s.photo, s.name, "w-16 h-16 text-lg", "bg-[#7A1E2B] text-[#F3DFB4]")}
                  <div class="min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-1.5 mb-1">
                      <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${pClass}">${esc(s.program)}</span>
                      <span class="blood-badge">${esc(s.bloodGroup)}</span>
                    </div>
                    <h3 class="font-serif-classic font-bold text-[#13293D] truncate">${esc(s.name)}</h3>
                    <p class="text-xs text-[#52606D]">ID: <strong class="text-[#13293D]">${esc(s.studentId)}</strong></p>
                    <p class="text-xs text-[#52606D]">Session: ${esc(s.session)} • Roll: ${esc(s.roll)}</p>
                  </div>
                </div>
                <div class="mt-4 pt-3 border-t border-[#E5DEC9] flex items-center justify-between text-xs">
                  <span class="text-[#52606D]">Reg: ${esc(s.regNo)}</span>
                  <span class="text-[#7A1E2B] font-semibold">Profile &amp; Photo →</span>
                </div>
              </div>
            `;
          }).join("");
        } else {
          cardWrap.classList.add("hidden");
          tableWrap.classList.remove("hidden");
          tableBody.innerHTML = filtered.map((s) => {
            const pClass = s.program === "Honours" ? "program-badge-hons" : "program-badge-masters";
            return `
              <tr class="hover:bg-[#FAF7F2]">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-2.5">
                    ${avatarMarkup(s.photo, s.name, "w-9 h-9 text-xs", "bg-[#7A1E2B] text-[#F3DFB4]")}
                    <div>
                      <div class="font-semibold text-[#13293D]">${esc(s.name)}</div>
                      <div class="text-xs text-[#52606D]">${esc(s.classYear)}</div>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3 font-medium text-[#13293D]">${esc(s.studentId)}</td>
                <td class="px-4 py-3">
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${pClass}">${esc(s.program)}</span>
                  <div class="text-xs text-[#52606D] mt-0.5">Session: ${esc(s.session)}</div>
                </td>
                <td class="px-4 py-3 text-xs text-[#52606D]">
                  <div>Reg: ${esc(s.regNo)}</div>
                  <div>Roll: ${esc(s.roll)}</div>
                </td>
                <td class="px-4 py-3"><span class="blood-badge">${esc(s.bloodGroup)}</span></td>
                <td class="px-4 py-3 text-right">
                  <button data-open-student="${esc(s.id)}" class="px-3 py-1.5 rounded-lg bg-[#13293D] text-white text-xs font-medium hover:bg-[#7A1E2B] transition">View</button>
                </td>
              </tr>
            `;
          }).join("");
        }
      }

      function renderStaff() {
        const q = (document.getElementById("staffSearchInput").value || "").trim().toLowerCase();
        const filtered = state.staff.filter((st) => {
          return !q ||
            st.name.toLowerCase().includes(q) ||
            st.designation.toLowerCase().includes(q) ||
            (st.staffId || "").toLowerCase().includes(q);
        });
        const grid = document.getElementById("staffGrid");
        const empty = document.getElementById("staffEmpty");
        if (filtered.length === 0) {
          grid.innerHTML = "";
          empty.classList.remove("hidden");
          return;
        }
        empty.classList.add("hidden");
        grid.innerHTML = filtered.map((st) => `
          <div class="heritage-card rounded-2xl p-6 flex items-center gap-4">
            ${avatarMarkup(st.photo, st.name, "w-20 h-20 text-xl", "bg-[#2F5D50] text-[#E8CFA0]")}
            <div class="min-w-0">
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#2F5D50]">${esc(st.designation)}</span>
              <h3 class="font-serif-classic text-lg font-bold text-[#13293D] mt-0.5 truncate">${esc(st.name)}</h3>
              <p class="text-xs text-[#52606D] mt-1">Staff ID: <strong class="text-[#13293D]">${esc(st.staffId)}</strong></p>
              ${st.phone ? `<p class="text-xs text-[#52606D] mt-0.5">Phone: ${esc(st.phone)}</p>` : ""}
            </div>
          </div>
        `).join("");
      }

      function renderAdminTables() {
        document.getElementById("adminStudentCount").textContent = `Total: ${state.students.length} students`;
        document.getElementById("adminStudentsTable").innerHTML = state.students.map((s) => `
          <tr class="hover:bg-[#FAF7F2]">
            <td class="px-4 py-2.5">
              <div class="flex items-center gap-2.5">
                ${avatarMarkup(s.photo, s.name, "w-9 h-9 text-xs", "bg-[#7A1E2B] text-[#F3DFB4]")}
                <div>
                  <div class="font-semibold text-[#13293D]">${esc(s.name)}</div>
                  <div class="text-xs text-[#52606D]">ID: ${esc(s.studentId)}</div>
                </div>
              </div>
            </td>
            <td class="px-4 py-2.5 text-xs">
              <div class="font-semibold text-[#13293D]">${esc(s.program)}</div>
              <div class="text-[#52606D]">${esc(s.session)} • ${esc(s.classYear)}</div>
            </td>
            <td class="px-4 py-2.5 text-xs text-[#52606D]">Reg: ${esc(s.regNo)}<br/>Roll: ${esc(s.roll)}</td>
            <td class="px-4 py-2.5"><span class="blood-badge">${esc(s.bloodGroup)}</span></td>
            <td class="px-4 py-2.5 text-right whitespace-nowrap space-x-1">
              <button data-edit-student="${esc(s.id)}" class="px-2.5 py-1 rounded bg-[#EBF2F7] text-[#13293D] text-xs font-semibold hover:bg-[#13293D] hover:text-white transition">Edit</button>
              <button data-del-student="${esc(s.id)}" class="px-2.5 py-1 rounded bg-[#FDF2F4] text-[#7A1E2B] text-xs font-semibold hover:bg-[#7A1E2B] hover:text-white transition">Delete</button>
            </td>
          </tr>
        `).join("");

        document.getElementById("adminTeachersTable").innerHTML = state.teachers.map((t) => `
          <tr class="hover:bg-[#FAF7F2]">
            <td class="px-4 py-2.5">
              <div class="flex items-center gap-2.5">
                ${avatarMarkup(t.photo, t.name, "w-9 h-9 text-xs", "bg-[#13293D] text-[#E8CFA0]")}
                <span class="font-semibold text-[#13293D]">${esc(t.name)}</span>
              </div>
            </td>
            <td class="px-4 py-2.5 text-xs">
              <div class="font-semibold text-[#7A1E2B]">${esc(t.designation)}</div>
              <div class="text-[#52606D]">${esc(t.role || "")}</div>
            </td>
            <td class="px-4 py-2.5 text-xs font-medium text-[#13293D]">${esc(t.teacherId)}</td>
            <td class="px-4 py-2.5 text-xs text-[#52606D]">${esc(t.qualification || "")}</td>
            <td class="px-4 py-2.5 text-right whitespace-nowrap space-x-1">
              <button data-edit-teacher="${esc(t.id)}" class="px-2.5 py-1 rounded bg-[#EBF2F7] text-[#13293D] text-xs font-semibold hover:bg-[#13293D] hover:text-white transition">Edit</button>
              <button data-del-teacher="${esc(t.id)}" class="px-2.5 py-1 rounded bg-[#FDF2F4] text-[#7A1E2B] text-xs font-semibold hover:bg-[#7A1E2B] hover:text-white transition">Delete</button>
            </td>
          </tr>
        `).join("");

        document.getElementById("adminStaffTable").innerHTML = state.staff.map((st) => `
          <tr class="hover:bg-[#FAF7F2]">
            <td class="px-4 py-2.5">
              <div class="flex items-center gap-2.5">
                ${avatarMarkup(st.photo, st.name, "w-9 h-9 text-xs", "bg-[#2F5D50] text-[#E8CFA0]")}
                <span class="font-semibold text-[#13293D]">${esc(st.name)}</span>
              </div>
            </td>
            <td class="px-4 py-2.5 text-xs text-[#2F5D50] font-semibold">${esc(st.designation)}</td>
            <td class="px-4 py-2.5 text-xs font-medium text-[#13293D]">${esc(st.staffId)}</td>
            <td class="px-4 py-2.5 text-xs text-[#52606D]">${esc(st.phone || "Not provided")}</td>
            <td class="px-4 py-2.5 text-right whitespace-nowrap space-x-1">
              <button data-edit-staff="${esc(st.id)}" class="px-2.5 py-1 rounded bg-[#EBF2F7] text-[#13293D] text-xs font-semibold hover:bg-[#13293D] hover:text-white transition">Edit</button>
              <button data-del-staff="${esc(st.id)}" class="px-2.5 py-1 rounded bg-[#FDF2F4] text-[#7A1E2B] text-xs font-semibold hover:bg-[#7A1E2B] hover:text-white transition">Delete</button>
            </td>
          </tr>
        `).join("");
      }

      function renderAll() {
        updateAdminAuthUI();
        renderHeroSlides();
        renderAdminSlides();
        renderSettingsAndStats();
        renderHomeTeachers();
        renderTeachers();
        renderStudents();
        renderStaff();
        renderAdminTables();
        refreshIcons();
      }

      // Modals
      function openTeacherModal(id) {
        const t = state.teachers.find((x) => x.id === id);
        if (!t) return;
        document.getElementById("modalTitle").textContent = "Faculty Profile";
        document.getElementById("modalBody").innerHTML = `
          <div class="flex flex-col items-center text-center pb-4 border-b border-[#E5DEC9]">
            ${avatarMarkup(t.photo, t.name, "w-28 h-28 text-3xl", "bg-[#13293D] text-[#E8CFA0]")}
            <h4 class="font-serif-classic text-xl font-bold text-[#13293D] mt-3">${esc(t.name)}</h4>
            <span class="mt-1 px-3 py-0.5 rounded-full text-xs font-bold bg-[#FDF2F4] text-[#7A1E2B] border border-[#F3CBD1]">${esc(t.designation)}</span>
            ${t.role ? `<p class="text-xs font-semibold text-[#8A6721] mt-1.5">${esc(t.role)}</p>` : ""}
          </div>
          <div class="grid grid-cols-1 gap-2.5 text-sm">
            <div class="flex justify-between py-1.5 border-b border-[#F2ECE0]"><span class="text-[#52606D]">Teacher ID</span><strong class="text-[#13293D]">${esc(t.teacherId)}</strong></div>
            <div class="flex justify-between py-1.5 border-b border-[#F2ECE0]"><span class="text-[#52606D]">Qualification</span><strong class="text-[#13293D]">${esc(t.qualification || "Not specified")}</strong></div>
            <div class="flex justify-between py-1.5"><span class="text-[#52606D]">Department</span><strong class="text-[#13293D]">Department of English</strong></div>
          </div>
        `;
        const modal = document.getElementById("detailModal");
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        refreshIcons();
      }

      function openStudentModal(id) {
        const s = state.students.find((x) => x.id === id);
        if (!s) return;
        const pLabel = s.program === "Honours" ? "Honours (B.A.)" : "Masters (M.A.)";
        document.getElementById("modalTitle").textContent = "Student Profile";
        document.getElementById("modalBody").innerHTML = `
          <div class="flex flex-col items-center text-center pb-4 border-b border-[#E5DEC9]">
            <div id="modalStudentAvatarWrap">${avatarMarkup(s.photo, s.name, "w-28 h-28 text-3xl", "bg-[#7A1E2B] text-[#F3DFB4]")}</div>
            <h4 class="font-serif-classic text-xl font-bold text-[#13293D] mt-3">${esc(s.name)}</h4>
            <div class="flex flex-wrap justify-center gap-2 mt-1.5">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${s.program === "Honours" ? "program-badge-hons" : "program-badge-masters"}">${pLabel}</span>
              <span class="blood-badge">Blood Group: ${esc(s.bloodGroup)}</span>
            </div>
            <label class="mt-3 px-3.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#D5CCB4] hover:border-[#7A1E2B] text-xs font-semibold text-[#13293D] cursor-pointer inline-flex items-center gap-1.5 transition">
              <i data-lucide="camera" class="w-3.5 h-3.5 text-[#7A1E2B]"></i>
              <span>${s.photo ? "Change Photo" : "Upload Student Photo"}</span>
              <input type="file" accept="image/*" id="modalStudentPhotoInput" class="hidden" />
            </label>
          </div>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between py-1.5 border-b border-[#F2ECE0]"><span class="text-[#52606D]">Student ID</span><strong class="text-[#13293D]">${esc(s.studentId)}</strong></div>
            <div class="flex justify-between py-1.5 border-b border-[#F2ECE0]"><span class="text-[#52606D]">Registration Number</span><strong class="text-[#13293D]">${esc(s.regNo)}</strong></div>
            <div class="flex justify-between py-1.5 border-b border-[#F2ECE0]"><span class="text-[#52606D]">Class Roll</span><strong class="text-[#13293D]">${esc(s.roll)}</strong></div>
            <div class="flex justify-between py-1.5 border-b border-[#F2ECE0]"><span class="text-[#52606D]">Session</span><strong class="text-[#13293D]">${esc(s.session)}</strong></div>
            <div class="flex justify-between py-1.5 border-b border-[#F2ECE0]"><span class="text-[#52606D]">Class / Year</span><strong class="text-[#13293D]">${esc(s.classYear)}</strong></div>
            <div class="flex justify-between py-1.5 border-b border-[#F2ECE0]"><span class="text-[#52606D]">Father's Name</span><strong class="text-[#13293D]">${esc(s.fatherName)}</strong></div>
            <div class="flex justify-between py-1.5 border-b border-[#F2ECE0]"><span class="text-[#52606D]">Mother's Name</span><strong class="text-[#13293D]">${esc(s.motherName)}</strong></div>
            ${s.phone ? `<div class="flex justify-between py-1.5"><span class="text-[#52606D]">Phone</span><strong class="text-[#13293D]">${esc(s.phone)}</strong></div>` : ""}
          </div>
        `;
        const modal = document.getElementById("detailModal");
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        refreshIcons();

        document.getElementById("modalStudentPhotoInput").addEventListener("change", function (ev) {
          const file = ev.target.files && ev.target.files[0];
          readImageFile(file, function (dataUrl) {
            s.photo = dataUrl;
            saveState();
            renderAll();
            document.getElementById("modalStudentAvatarWrap").innerHTML = avatarMarkup(s.photo, s.name, "w-28 h-28 text-3xl", "bg-[#7A1E2B] text-[#F3DFB4]");
            showToast("Student portrait updated successfully!");
          });
        });
      }

      function closeDetailModal() {
        const modal = document.getElementById("detailModal");
        modal.classList.add("hidden");
        modal.classList.remove("flex");
      }

      // Reset Admin Forms
      function resetStudentForm() {
        document.getElementById("adminStudentForm").reset();
        document.getElementById("sEditId").value = "";
        studentTempPhoto = "";
        document.getElementById("sPhotoPreviewWrap").classList.add("hidden");
        document.getElementById("studentFormTitle").textContent = "Add New Student";
        document.getElementById("sSubmitBtnText").textContent = "Save Student Record";
        document.getElementById("studentFormResetBtn").classList.add("hidden");
      }

      function resetTeacherForm() {
        document.getElementById("adminTeacherForm").reset();
        document.getElementById("tEditId").value = "";
        teacherTempPhoto = "";
        document.getElementById("tPhotoPreviewWrap").classList.add("hidden");
        document.getElementById("teacherFormTitle").textContent = "Add New Faculty Member";
        document.getElementById("tSubmitBtnText").textContent = "Save Faculty Member";
        document.getElementById("teacherFormResetBtn").classList.add("hidden");
      }

      function resetStaffForm() {
        document.getElementById("adminStaffForm").reset();
        document.getElementById("stEditId").value = "";
        staffTempPhoto = "";
        document.getElementById("stPhotoPreviewWrap").classList.add("hidden");
        document.getElementById("staffFormTitle").textContent = "Add New Staff Member";
        document.getElementById("stSubmitBtnText").textContent = "Save Staff Member";
        document.getElementById("staffFormResetBtn").classList.add("hidden");
      }

      // Global Delegated Click Listeners
      document.addEventListener("click", function (e) {
        const navBtn = e.target.closest("[data-nav]");
        if (navBtn) {
          navigateTo(navBtn.getAttribute("data-nav"));
          return;
        }
        const gotoSlide = e.target.closest("[data-goto-slide]");
        if (gotoSlide) {
          goToSlide(Number(gotoSlide.getAttribute("data-goto-slide")));
          startSlideshowTimer();
          return;
        }
        const jumpProg = e.target.closest("[data-jump-program]");
        if (jumpProg) {
          studentProgramFilter = jumpProg.getAttribute("data-jump-program");
          document.querySelectorAll(".program-tab").forEach((b) => {
            const active = b.getAttribute("data-program") === studentProgramFilter;
            b.classList.toggle("bg-[#13293D]", active);
            b.classList.toggle("text-white", active);
            b.classList.toggle("text-[#13293D]", !active);
          });
          navigateTo("students");
          return;
        }
        const adminJump = e.target.closest("[data-admin-tab]");
        if (adminJump) {
          const tab = adminJump.getAttribute("data-admin-tab");
          navigateTo("admin");
          switchAdminTab(tab);
          return;
        }
        const atab = e.target.closest("[data-atab]");
        if (atab) {
          switchAdminTab(atab.getAttribute("data-atab"));
          return;
        }
        const openTeacher = e.target.closest("[data-open-teacher]");
        if (openTeacher) {
          openTeacherModal(openTeacher.getAttribute("data-open-teacher"));
          return;
        }
        const openStudent = e.target.closest("[data-open-student]");
        if (openStudent) {
          openStudentModal(openStudent.getAttribute("data-open-student"));
          return;
        }

        // Delete Slide
        const delSlide = e.target.closest("[data-del-slide]");
        if (delSlide) {
          if (state.settings.slides.length <= 1) {
            showToast("At least one slideshow image is required.", true);
            return;
          }
          const sid = delSlide.getAttribute("data-del-slide");
          askConfirm("Delete Slide", "Are you sure you want to remove this image from the homepage slideshow?", function () {
            state.settings.slides = state.settings.slides.filter((x) => x.id !== sid);
            currentSlideIdx = 0;
            saveState();
            renderAll();
            startSlideshowTimer();
            showToast("Slide removed.");
          });
          return;
        }

        // Teacher filter pills
        const tPill = e.target.closest(".teacher-pill");
        if (tPill) {
          teacherFilterDesig = tPill.getAttribute("data-desig");
          document.querySelectorAll(".teacher-pill").forEach((b) => {
            const active = b === tPill;
            b.classList.toggle("bg-[#13293D]", active);
            b.classList.toggle("text-white", active);
            b.classList.toggle("border-[#13293D]", active);
            b.classList.toggle("bg-white", !active);
            b.classList.toggle("text-[#3E4C59]", !active);
            b.classList.toggle("border-[#D5CCB4]", !active);
          });
          renderTeachers();
          return;
        }

        // Student program tabs
        const pTab = e.target.closest(".program-tab");
        if (pTab) {
          studentProgramFilter = pTab.getAttribute("data-program");
          document.querySelectorAll(".program-tab").forEach((b) => {
            const active = b === pTab;
            b.classList.toggle("bg-[#13293D]", active);
            b.classList.toggle("text-white", active);
            b.classList.toggle("text-[#13293D]", !active);
          });
          renderStudents();
          return;
        }

        // Edit / Delete Student
        const editS = e.target.closest("[data-edit-student]");
        if (editS) {
          const s = state.students.find((x) => x.id === editS.getAttribute("data-edit-student"));
          if (!s) return;
          document.getElementById("sEditId").value = s.id;
          document.getElementById("sName").value = s.name;
          document.getElementById("sFather").value = s.fatherName;
          document.getElementById("sMother").value = s.motherName;
          document.getElementById("sProgram").value = s.program;
          document.getElementById("sSession").value = s.session;
          document.getElementById("sClassYear").value = s.classYear;
          document.getElementById("sStudentId").value = s.studentId;
          document.getElementById("sRegNo").value = s.regNo;
          document.getElementById("sRoll").value = s.roll;
          document.getElementById("sBlood").value = s.bloodGroup;
          document.getElementById("sPhone").value = s.phone || "";
          studentTempPhoto = s.photo || "";
          if (studentTempPhoto) {
            document.getElementById("sPhotoPreview").src = studentTempPhoto;
            document.getElementById("sPhotoPreviewWrap").classList.remove("hidden");
          } else {
            document.getElementById("sPhotoPreviewWrap").classList.add("hidden");
          }
          document.getElementById("studentFormTitle").textContent = "Edit Student Record";
          document.getElementById("sSubmitBtnText").textContent = "Save Changes";
          document.getElementById("studentFormResetBtn").classList.remove("hidden");
          window.scrollTo({ top: 140, behavior: "smooth" });
          return;
        }
        const delS = e.target.closest("[data-del-student]");
        if (delS) {
          const id = delS.getAttribute("data-del-student");
          askConfirm("Delete Student", "Are you sure you want to permanently remove this student record?", function () {
            state.students = state.students.filter((x) => x.id !== id);
            saveState();
            renderAll();
            showToast("Student record deleted.");
          });
          return;
        }

        // Edit / Delete Teacher
        const editT = e.target.closest("[data-edit-teacher]");
        if (editT) {
          const t = state.teachers.find((x) => x.id === editT.getAttribute("data-edit-teacher"));
          if (!t) return;
          document.getElementById("tEditId").value = t.id;
          document.getElementById("tName").value = t.name;
          document.getElementById("tDesignation").value = t.designation;
          document.getElementById("tTeacherId").value = t.teacherId;
          document.getElementById("tQualification").value = t.qualification || "";
          document.getElementById("tRole").value = t.role || "";
          teacherTempPhoto = t.photo || "";
          if (teacherTempPhoto) {
            document.getElementById("tPhotoPreview").src = teacherTempPhoto;
            document.getElementById("tPhotoPreviewWrap").classList.remove("hidden");
          } else {
            document.getElementById("tPhotoPreviewWrap").classList.add("hidden");
          }
          document.getElementById("teacherFormTitle").textContent = "Edit Faculty Member";
          document.getElementById("tSubmitBtnText").textContent = "Save Changes";
          document.getElementById("teacherFormResetBtn").classList.remove("hidden");
          window.scrollTo({ top: 140, behavior: "smooth" });
          return;
        }
        const delT = e.target.closest("[data-del-teacher]");
        if (delT) {
          const id = delT.getAttribute("data-del-teacher");
          askConfirm("Delete Faculty Member", "Are you sure you want to remove this faculty member?", function () {
            state.teachers = state.teachers.filter((x) => x.id !== id);
            saveState();
            renderAll();
            showToast("Faculty record deleted.");
          });
          return;
        }

        // Edit / Delete Staff
        const editSt = e.target.closest("[data-edit-staff]");
        if (editSt) {
          const st = state.staff.find((x) => x.id === editSt.getAttribute("data-edit-staff"));
          if (!st) return;
          document.getElementById("stEditId").value = st.id;
          document.getElementById("stName").value = st.name;
          document.getElementById("stDesignation").value = st.designation;
          document.getElementById("stStaffId").value = st.staffId;
          document.getElementById("stPhone").value = st.phone || "";
          staffTempPhoto = st.photo || "";
          if (staffTempPhoto) {
            document.getElementById("stPhotoPreview").src = staffTempPhoto;
            document.getElementById("stPhotoPreviewWrap").classList.remove("hidden");
          } else {
            document.getElementById("stPhotoPreviewWrap").classList.add("hidden");
          }
          document.getElementById("staffFormTitle").textContent = "Edit Staff Member";
          document.getElementById("stSubmitBtnText").textContent = "Save Changes";
          document.getElementById("staffFormResetBtn").classList.remove("hidden");
          window.scrollTo({ top: 140, behavior: "smooth" });
          return;
        }
        const delSt = e.target.closest("[data-del-staff]");
        if (delSt) {
          const id = delSt.getAttribute("data-del-staff");
          askConfirm("Delete Staff Member", "Are you sure you want to remove this staff record?", function () {
            state.staff = state.staff.filter((x) => x.id !== id);
            saveState();
            renderAll();
            showToast("Staff record deleted.");
          });
          return;
        }
      });

      // Delegated change handler for replacing an existing slide image
      document.addEventListener("change", function (e) {
        const slideInput = e.target.closest("[data-replace-slide]");
        if (slideInput && slideInput.files && slideInput.files[0]) {
          const sid = slideInput.getAttribute("data-replace-slide");
          readImageFile(slideInput.files[0], function (dataUrl) {
            const idx = state.settings.slides.findIndex((x) => x.id === sid);
            if (idx !== -1) {
              state.settings.slides[idx].image = dataUrl;
              saveState();
              renderAll();
              showToast("Slide image replaced successfully!");
            }
          });
        }
      });

      // Slideshow Controls
      document.getElementById("slidePrevBtn").addEventListener("click", function () {
        goToSlide(currentSlideIdx - 1);
        startSlideshowTimer();
      });
      document.getElementById("slideNextBtn").addEventListener("click", function () {
        goToSlide(currentSlideIdx + 1);
        startSlideshowTimer();
      });
      document.getElementById("slideTogglePlayBtn").addEventListener("click", function () {
        slideAutoplay = !slideAutoplay;
        this.innerHTML = `<i data-lucide="${slideAutoplay ? "pause" : "play"}" class="w-3.5 h-3.5"></i>`;
        document.querySelectorAll("#heroSlidesContainer .hero-slide").forEach((el) => {
          el.classList.toggle("paused", !slideAutoplay);
        });
        refreshIcons();
        startSlideshowTimer();
      });

      // Add New Slide Form
      document.getElementById("addSlideForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const fileInput = document.getElementById("newSlideFile");
        const caption = document.getElementById("newSlideCaption").value.trim();
        if (!fileInput.files || !fileInput.files[0]) {
          showToast("Please select an image file.", true);
          return;
        }
        readImageFile(fileInput.files[0], function (dataUrl) {
          state.settings.slides.push({
            id: "sl-" + Date.now(),
            image: dataUrl,
            caption: caption
          });
          saveState();
          document.getElementById("addSlideForm").reset();
          renderAll();
          startSlideshowTimer();
          showToast("New slide added to the homepage motion slideshow!");
        });
      });

      document.getElementById("resetSlidesBtn").addEventListener("click", function () {
        state.settings.slides = clone(DEFAULT_DATA.settings.slides);
        currentSlideIdx = 0;
        saveState();
        renderAll();
        startSlideshowTimer();
        showToast("Default slideshow images restored.");
      });

      // About Library Image
      document.getElementById("settingAboutFile").addEventListener("change", function (e) {
        readImageFile(e.target.files[0], function (dataUrl) {
          state.settings.aboutImg = dataUrl;
          saveState();
          renderSettingsAndStats();
          showToast("About page library image updated!");
        });
      });
      document.getElementById("resetAboutBtn").addEventListener("click", function () {
        state.settings.aboutImg = DEFAULT_LIBRARY;
        saveState();
        renderSettingsAndStats();
        showToast("Default library image restored.");
      });

      // Chairman Form
      document.getElementById("chPhotoFile").addEventListener("change", function (e) {
        readImageFile(e.target.files[0], function (dataUrl) {
          chairmanTempPhoto = dataUrl;
          document.getElementById("chPhotoPreviewWrap").innerHTML = avatarMarkup(chairmanTempPhoto, document.getElementById("chName").value, "w-16 h-16 text-xl", "bg-[#7A1E2B] text-[#F3DFB4]");
        });
      });
      document.getElementById("chPhotoClearBtn").addEventListener("click", function () {
        chairmanTempPhoto = "";
        document.getElementById("chPhotoFile").value = "";
        document.getElementById("chPhotoPreviewWrap").innerHTML = avatarMarkup("", document.getElementById("chName").value, "w-16 h-16 text-xl", "bg-[#7A1E2B] text-[#F3DFB4]");
      });
      document.getElementById("adminChairmanForm").addEventListener("submit", function (e) {
        e.preventDefault();
        state.settings.notice = document.getElementById("settingNoticeInput").value.trim();
        state.settings.chairman = {
          name: document.getElementById("chName").value.trim(),
          designation: document.getElementById("chDesig").value.trim(),
          qualification: document.getElementById("chQual").value.trim(),
          message: document.getElementById("chMessage").value.trim(),
          photo: chairmanTempPhoto
        };
        saveState();
        renderAll();
        showToast("Chairman profile and notice updated successfully!");
      });

      // Mobile menu
      document.getElementById("mobileMenuBtn").addEventListener("click", function () {
        document.getElementById("mobileMenu").classList.toggle("hidden");
      });

      // Home quick search
      document.getElementById("homeQuickSearchForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const val = document.getElementById("homeQuickSearchInput").value.trim();
        document.getElementById("studentSearchInput").value = val;
        studentProgramFilter = "All";
        navigateTo("students");
      });

      // Live search & filters
      document.getElementById("teacherSearchInput").addEventListener("input", renderTeachers);
      document.getElementById("studentSearchInput").addEventListener("input", renderStudents);
      document.getElementById("studentSessionFilter").addEventListener("change", renderStudents);
      document.getElementById("studentBloodFilter").addEventListener("change", renderStudents);
      document.getElementById("staffSearchInput").addEventListener("input", renderStaff);

      document.getElementById("studentResetFilters").addEventListener("click", function () {
        document.getElementById("studentSearchInput").value = "";
        document.getElementById("studentSessionFilter").value = "All";
        document.getElementById("studentBloodFilter").value = "All";
        studentProgramFilter = "All";
        document.querySelectorAll(".program-tab").forEach((b) => {
          const active = b.getAttribute("data-program") === "All";
          b.classList.toggle("bg-[#13293D]", active);
          b.classList.toggle("text-white", active);
          b.classList.toggle("text-[#13293D]", !active);
        });
        renderStudents();
      });

      // View mode toggle
      document.getElementById("viewModeCard").addEventListener("click", function () {
        studentViewMode = "card";
        this.classList.add("bg-[#13293D]", "text-white");
        this.classList.remove("text-[#52606D]");
        const tblBtn = document.getElementById("viewModeTable");
        tblBtn.classList.remove("bg-[#13293D]", "text-white");
        tblBtn.classList.add("text-[#52606D]");
        renderStudents();
      });
      document.getElementById("viewModeTable").addEventListener("click", function () {
        studentViewMode = "table";
        this.classList.add("bg-[#13293D]", "text-white");
        this.classList.remove("text-[#52606D]");
        const crdBtn = document.getElementById("viewModeCard");
        crdBtn.classList.remove("bg-[#13293D]", "text-white");
        crdBtn.classList.add("text-[#52606D]");
        renderStudents();
      });

      // Modals close
      document.getElementById("closeDetailModal").addEventListener("click", closeDetailModal);
      document.getElementById("detailModal").addEventListener("click", function (e) {
        if (e.target === this) closeDetailModal();
      });
      document.getElementById("confirmCancelBtn").addEventListener("click", closeConfirm);
      document.getElementById("confirmOkBtn").addEventListener("click", function () {
        if (typeof pendingConfirmCallback === "function") pendingConfirmCallback();
        closeConfirm();
      });

      // Photo uploads in Admin CRUD Forms
      document.getElementById("sPhotoFile").addEventListener("change", function (e) {
        readImageFile(e.target.files[0], function (dataUrl) {
          studentTempPhoto = dataUrl;
          document.getElementById("sPhotoPreview").src = dataUrl;
          document.getElementById("sPhotoPreviewWrap").classList.remove("hidden");
        });
      });
      document.getElementById("sPhotoClearBtn").addEventListener("click", function () {
        studentTempPhoto = "";
        document.getElementById("sPhotoFile").value = "";
        document.getElementById("sPhotoPreviewWrap").classList.add("hidden");
      });

      document.getElementById("tPhotoFile").addEventListener("change", function (e) {
        readImageFile(e.target.files[0], function (dataUrl) {
          teacherTempPhoto = dataUrl;
          document.getElementById("tPhotoPreview").src = dataUrl;
          document.getElementById("tPhotoPreviewWrap").classList.remove("hidden");
        });
      });
      document.getElementById("tPhotoClearBtn").addEventListener("click", function () {
        teacherTempPhoto = "";
        document.getElementById("tPhotoFile").value = "";
        document.getElementById("tPhotoPreviewWrap").classList.add("hidden");
      });

      document.getElementById("stPhotoFile").addEventListener("change", function (e) {
        readImageFile(e.target.files[0], function (dataUrl) {
          staffTempPhoto = dataUrl;
          document.getElementById("stPhotoPreview").src = dataUrl;
          document.getElementById("stPhotoPreviewWrap").classList.remove("hidden");
        });
      });
      document.getElementById("stPhotoClearBtn").addEventListener("click", function () {
        staffTempPhoto = "";
        document.getElementById("stPhotoFile").value = "";
        document.getElementById("stPhotoPreviewWrap").classList.add("hidden");
      });

      // Admin Submit: Student
      document.getElementById("adminStudentForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const editId = document.getElementById("sEditId").value;
        const payload = {
          id: editId || "s-" + Date.now(),
          name: document.getElementById("sName").value.trim(),
          fatherName: document.getElementById("sFather").value.trim(),
          motherName: document.getElementById("sMother").value.trim(),
          program: document.getElementById("sProgram").value,
          session: document.getElementById("sSession").value.trim(),
          classYear: document.getElementById("sClassYear").value,
          studentId: document.getElementById("sStudentId").value.trim(),
          regNo: document.getElementById("sRegNo").value.trim(),
          roll: document.getElementById("sRoll").value.trim(),
          bloodGroup: document.getElementById("sBlood").value,
          phone: document.getElementById("sPhone").value.trim(),
          photo: studentTempPhoto
        };
        if (editId) {
          const idx = state.students.findIndex((x) => x.id === editId);
          if (idx !== -1) state.students[idx] = payload;
          showToast("Student record updated!");
        } else {
          state.students.unshift(payload);
          showToast("New student record added!");
        }
        saveState();
        resetStudentForm();
        renderAll();
      });
      document.getElementById("studentFormResetBtn").addEventListener("click", resetStudentForm);

      // Admin Submit: Teacher
      document.getElementById("adminTeacherForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const editId = document.getElementById("tEditId").value;
        const payload = {
          id: editId || "t-" + Date.now(),
          name: document.getElementById("tName").value.trim(),
          designation: document.getElementById("tDesignation").value,
          teacherId: document.getElementById("tTeacherId").value.trim(),
          qualification: document.getElementById("tQualification").value.trim(),
          role: document.getElementById("tRole").value.trim(),
          photo: teacherTempPhoto
        };
        if (editId) {
          const idx = state.teachers.findIndex((x) => x.id === editId);
          if (idx !== -1) state.teachers[idx] = payload;
          showToast("Faculty record updated!");
        } else {
          state.teachers.push(payload);
          showToast("New faculty member added!");
        }
        saveState();
        resetTeacherForm();
        renderAll();
      });
      document.getElementById("teacherFormResetBtn").addEventListener("click", resetTeacherForm);

      // Admin Submit: Staff
      document.getElementById("adminStaffForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const editId = document.getElementById("stEditId").value;
        const payload = {
          id: editId || "st-" + Date.now(),
          name: document.getElementById("stName").value.trim(),
          designation: document.getElementById("stDesignation").value.trim(),
          staffId: document.getElementById("stStaffId").value.trim(),
          phone: document.getElementById("stPhone").value.trim(),
          photo: staffTempPhoto
        };
        if (editId) {
          const idx = state.staff.findIndex((x) => x.id === editId);
          if (idx !== -1) state.staff[idx] = payload;
          showToast("Staff record updated!");
        } else {
          state.staff.push(payload);
          showToast("New staff member added!");
        }
        saveState();
        resetStaffForm();
        renderAll();
      });
      document.getElementById("staffFormResetBtn").addEventListener("click", resetStaffForm);

      // Backup & Reset
      document.getElementById("exportJsonBtn").addEventListener("click", function () {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "ngc-english-dept-backup.json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("JSON backup downloaded!");
      });

      document.getElementById("importJsonInput").addEventListener("change", function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (ev) {
          try {
            const parsed = JSON.parse(ev.target.result);
            if (parsed && Array.isArray(parsed.students) && Array.isArray(parsed.teachers)) {
              state = parsed;
              if (!state.settings) state.settings = clone(DEFAULT_DATA.settings);
              if (!Array.isArray(state.settings.slides) || state.settings.slides.length === 0) {
                state.settings.slides = clone(DEFAULT_DATA.settings.slides);
              }
              if (!state.settings.chairman) state.settings.chairman = clone(DEFAULT_DATA.settings.chairman);
              if (!Array.isArray(state.staff)) state.staff = [];
              chairmanTempPhoto = state.settings.chairman.photo || "";
              saveState();
              renderAll();
              startSlideshowTimer();
              showToast("Backup data imported successfully!");
            } else {
              showToast("Invalid backup file format.", true);
            }
          } catch (err) {
            showToast("Could not read JSON file.", true);
          }
        };
        reader.readAsText(file);
        e.target.value = "";
      });

      document.getElementById("resetAllDataBtn").addEventListener("click", function () {
        askConfirm("Reset All Data", "Are you sure you want to restore all default records, slides, and Chairman details?", function () {
          state = clone(DEFAULT_DATA);
          chairmanTempPhoto = "";
          currentSlideIdx = 0;
          saveState();
          renderAll();
          startSlideshowTimer();
          showToast("All data reset to defaults.");
        });
      });

      // Admin Login / Logout / Credentials Handlers
      document.getElementById("toggleLoginPwBtn").addEventListener("click", function () {
        const inp = document.getElementById("loginPassword");
        const isPw = inp.type === "password";
        inp.type = isPw ? "text" : "password";
        this.innerHTML = `<i data-lucide="${isPw ? "eye-off" : "eye"}" class="w-4 h-4"></i>`;
        refreshIcons();
      });

      document.getElementById("adminLoginForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const u = document.getElementById("loginUsername").value.trim();
        const p = document.getElementById("loginPassword").value;
        const err = document.getElementById("adminLoginError");
        if (u === state.adminAuth.username && p === state.adminAuth.password) {
          isAdminLoggedIn = true;
          try { sessionStorage.setItem(ADMIN_SESSION_KEY, "true"); } catch (ex) {}
          err.classList.add("hidden");
          document.getElementById("adminLoginForm").reset();
          updateAdminAuthUI();
          refreshIcons();
          showToast("Signed in to Admin Panel successfully!");
        } else {
          err.textContent = "Invalid username or password. Please try again.";
          err.classList.remove("hidden");
        }
      });

      document.getElementById("adminLogoutBtn").addEventListener("click", function () {
        isAdminLoggedIn = false;
        try { sessionStorage.removeItem(ADMIN_SESSION_KEY); } catch (ex) {}
        updateAdminAuthUI();
        showToast("Signed out of Admin Panel.");
      });

      document.getElementById("changeCredentialsForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const nu = document.getElementById("credNewUser").value.trim();
        const np = document.getElementById("credNewPass").value;
        if (!nu || np.length < 4) {
          showToast("Username cannot be empty and password must be at least 4 characters.", true);
          return;
        }
        state.adminAuth = { username: nu, password: np };
        saveState();
        document.getElementById("credNewPass").value = "";
        showToast("Admin login credentials updated!");
      });

      // Init
      document.getElementById("currentYear").textContent = new Date().getFullYear();
      const initialHash = (window.location.hash || "").replace(/^#\/?/, "");
      renderAll();
      startSlideshowTimer();
      if (["home", "about", "teachers", "students", "staff", "admin"].includes(initialHash)) {
        navigateTo(initialHash);
      }
    })();
