// ===== 설정 =====
// Google Apps Script 웹 앱 URL을 아래에 붙여넣으세요
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyUyNpju4FuJghz04uHvopu7Vf5nci5CSIO5wj94L4r-h3jKFkxRHE78EMXUYDwQRfHNg/exec';

// ===== 네비게이션 모바일 토글 =====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// 네비게이션 링크 클릭 시 메뉴 닫기
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

// ===== 메뉴 탭 전환 =====
const menuTabs = document.querySelectorAll('.menu-tab');
const menuGrids = document.querySelectorAll('.menu-grid');

menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.tab;

        menuTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        menuGrids.forEach(grid => {
            grid.classList.toggle('hidden', grid.id !== target);
        });
    });
});

// ===== 예약 날짜 설정 (오늘 이후만 선택 가능) =====
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// 주말 선택 방지
dateInput.addEventListener('input', () => {
    const selected = new Date(dateInput.value);
    const day = selected.getDay();
    if (day === 0 || day === 6) {
        alert('주말은 예약할 수 없습니다. 평일을 선택해주세요.');
        dateInput.value = '';
    }
});

// ===== 예약 폼 제출 =====
const form = document.getElementById('reservationForm');
const submitBtn = document.getElementById('submitBtn');
const modalOverlay = document.getElementById('modalOverlay');
const modalMessage = document.getElementById('modalMessage');
const modalClose = document.getElementById('modalClose');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 유효성 검사
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    if (!data.name || !data.department || !data.email || !data.date || !data.time || !data.people || !data.seatType) {
        alert('필수 항목을 모두 입력해주세요.');
        return;
    }

    // 미팅룸 인원 체크
    if (data.seatType === '미팅룸' && parseInt(data.people) > 6) {
        alert('미팅룸은 최대 6인까지 이용 가능합니다.');
        return;
    }

    // 제출 버튼 비활성화
    submitBtn.disabled = true;
    submitBtn.textContent = '예약 접수 중...';

    try {
        // Google Apps Script로 데이터 전송
        if (APPS_SCRIPT_URL === 'YOUR_APPS_SCRIPT_URL_HERE') {
            // Apps Script 미설정 시 데모 모드
            console.log('데모 모드 - 전송 데이터:', data);
            await new Promise(resolve => setTimeout(resolve, 1000));
        } else {
            await fetch(APPS_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        }

        // 성공 모달 표시
        modalMessage.textContent =
            `${data.name}님, ${data.date} ${data.time}에 ${data.seatType} ${data.people}명 예약이 접수되었습니다.`;
        modalOverlay.classList.add('show');

        // 폼 초기화
        form.reset();
        dateInput.setAttribute('min', today);

    } catch (error) {
        console.error('예약 오류:', error);
        alert('예약 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = '예약 신청하기';
    }
});

// ===== 모달 닫기 =====
modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('show');
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('show');
    }
});

// ===== 스크롤 시 네비게이션 스타일 =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 16px rgba(0,0,0,0.08)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});
