// تابع جستجوی اصلی (مثل گوگل)
function handleSearch() {
  const input = document.getElementById('searchInput').value.trim();
  if (input === '') return;

  // تشخیص آدرس یا جستجوی معمولی
  let url;
  if (input.startsWith('http://') || input.startsWith('https://')) {
    url = input;
  } else if (input.includes('.') && !input.includes(' ') && (input.endsWith('.com') || input.endsWith('.org') || input.endsWith('.net') || input.endsWith('.ir') || input.includes('.co'))) {
    url = 'https://' + input;
  } else {
    url = `https://www.google.com/search?q=${encodeURIComponent(input)}`;
  }
  window.open(url, '_blank');
}

// جستجو با فشردن Enter
const searchInputElem = document.getElementById('searchInput');
searchInputElem.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    handleSearch();
  }
});

// قابلیت اضافه: حذف متن با ESC (رفتار گوگل واقعی)
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    searchInputElem.value = '';
    searchInputElem.blur();
  }
});