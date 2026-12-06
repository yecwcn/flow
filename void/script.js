const 로딩 = document.getElementById('로딩');
const 세로 = document.getElementById('세로');
const 가로 = document.getElementById('가로');
const 로딩사진 = 로딩.querySelectorAll('img');
const 세로사진 = document.querySelectorAll('#세로 > img');
const 가로사진 = document.querySelectorAll('.배치 img');
const 가로배치 = document.querySelector('.배치');
let 가로보기 = false;
let 배율 = 1;

window.onload = function () {
    window.scrollTo(0, 0);
    로딩사진[0].style.opacity = 1;

    setTimeout(function () {
        로딩사진[1].style.opacity = 1;
    }, 1000);

    setTimeout(function () {
        로딩사진[2].style.opacity = 1;
    }, 2000);

    setTimeout(function () {
        로딩사진[3].style.opacity = 1;
    }, 3000);

    setTimeout(function () {
        로딩.style.display = 'none';
        세로로();
    }, 4000);
};

function 세로로() {
    가로보기 = false;
    가로.style.display = 'none';
    세로.style.display = 'block';
    document.body.style.overflowX = 'hidden';
    document.body.style.overflowY = 'auto';
    window.scrollTo(0, 0);
}

function 가로크기() {
    const 높이 = Math.max(1, window.innerHeight - 86);
    배율 = 높이 / 332 * 1.176;
    가로배치.style.transform = 'scale(' + 배율 + ')';
    가로배치.style.top = (높이 - 332 * 배율) / 2 + 'px';
    가로.style.width = 2048 * 배율 + 'px';
    가로.style.height = 높이 + 'px';
}

function 가로로() {
    가로보기 = true;
    세로.style.display = 'none';
    가로.style.display = 'block';
    document.body.style.overflowX = 'auto';
    document.body.style.overflowY = 'hidden';
    가로크기();
    window.scrollTo(0, 0);
}

const 이동사진 = [0, 6, 12, 19];
const 세로버튼 = document.querySelectorAll('#세로 nav button');
const 가로버튼 = document.querySelectorAll('#가로 nav button');

for (let i = 0; i < 4; i += 1) {
    세로버튼[i].onclick = function () {
        세로사진[이동사진[i]].scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'nearest'
        });
    };

    가로버튼[i].onclick = function () {
        가로사진[이동사진[i]].scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        });
    };
}

세로버튼[4].onclick = 가로로;
가로버튼[4].onclick = 세로로;

window.addEventListener('wheel', function (event) {
    if (가로보기 && !event.target.closest('nav') && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        window.scrollBy(event.deltaY, 0);
    }
}, { passive: false });

window.addEventListener('resize', function () {
    if (가로보기) {
        const 위치 = window.scrollX / 배율;
        가로크기();
        window.scrollTo(위치 * 배율, 0);
    }
});
