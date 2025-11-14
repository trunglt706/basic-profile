document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling (Cuộn trơn tru)
    const scrollLinks = document.querySelectorAll('a.nav-link[href^="#"]');
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 2. Typing Effect (Hiệu ứng đánh máy)
    const typingTextElement = document.getElementById('typing-text');
    const textsToType = [
        "Chuyên gia Thiết kế Web", 
        "Nhà phát triển Full-stack", 
        "Giải pháp Phần mềm Tối ưu"
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = textsToType[textIndex];
        let displayText = currentText.substring(0, charIndex);
        typingTextElement.textContent = displayText;

        if (!isDeleting) {
            charIndex++;
        } else {
            charIndex--;
        }

        if (!isDeleting && charIndex > currentText.length) {
            // Dừng lại một lúc sau khi gõ xong
            isDeleting = true;
            setTimeout(type, 1500);
            return;
        }

        if (isDeleting && charIndex < 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % textsToType.length; // Chuyển sang đoạn text tiếp theo
            setTimeout(type, 500); // Dừng lại một lúc trước khi gõ lại
            return;
        }

        const typingSpeed = isDeleting ? 75 : 150; // Tốc độ xóa nhanh hơn tốc độ gõ
        setTimeout(type, typingSpeed);
    }

    // Bắt đầu hiệu ứng đánh máy khi trang tải xong
    if (typingTextElement) {
        type();
    }
});