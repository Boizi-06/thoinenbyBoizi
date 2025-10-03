const flame = document.querySelector('.flame');
const btnThoiNen = document.getElementById('btnThoiNen');
const btnReset = document.getElementById('btnReset');
let nen = true;

btnThoiNen.addEventListener('click', () => {
  if (nen) {                    // nếu đang cháy
    flame.style.display = 'none';
    nen = false;
  } else {                      // nếu đã tắt
    flame.style.display = 'block';
    nen = true;
  }
});

btnReset.addEventListener('click', () => {
  flame.style.display = 'block'; // bật lại lửa
  nen = true;                    // đồng bộ trạng thái
});
