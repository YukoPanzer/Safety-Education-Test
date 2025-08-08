// 모바일 메뉴 토글
const menuToggle = document.getElementById('mobile-menu-toggle');
const mobileNav = document.getElementById('mobile-nav');

menuToggle.addEventListener('click', () => {
  mobileNav.classList.toggle('show');
});

// 퀴즈 제출 처리
const quizForm = document.getElementById('quiz-form');
const quizResult = document.getElementById('quiz-result');
let quizPassed = false;

quizForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(quizForm);
  let score = 0;
  if (formData.get('q1') === '충격으로 인한 손상') score += 50;
  if (formData.get('q2') === '안전대(하네스)') score += 50;

  quizResult.textContent = `점수: ${score}점`;

  if (score >= 60) {
    quizResult.textContent += ' — 축하합니다! 퀴즈에 합격하셨어요.';
    quizPassed = true;
  } else {
    quizResult.textContent += ' — 아쉽지만 다시 도전해 주세요.';
    quizPassed = false;
  }
});

// 수료증 출력
const printCertBtn = document.getElementById('print-cert-btn');
const certStatus = document.getElementById('cert-status');

printCertBtn.addEventListener('click', () => {
  if (!quizPassed) {
    certStatus.textContent = '퀴즈에 합격해야 수료증을 발급할 수 있습니다!';
    certStatus.style.color = 'red';
    return;
  }
  certStatus.textContent = '';
  const printWindow = window.open('', '', 'width=800,height=600');
  printWindow.document.write(`
    <html>
      <head><title>수료증</title></head>
      <body style="font-family: Arial; padding: 40px; text-align: center;">
        <h1>수료증</h1>
        <p>본인은 아래 강의를 성공적으로 이수하였음을 증명합니다.</p>
        <h2>A.R.O. 안전보건교육</h2>
        <p>수강자: (홍길동)</p>
        <p>발행일: ${new Date().toLocaleDateString()}</p>
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
});