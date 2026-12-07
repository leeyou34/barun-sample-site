/* 기한 계산기 — worker.html에서만 불러옵니다 (업무 261206-02)
   정책(2026-12-06 감수 반영):
   - 부당해고 구제신청 3개월만 말일이 토·일요일이면 다음 평일로 옮겨 표시합니다.
   - 14일 정산·12개월 수급기간은 원래 날짜를 그대로 보여 주고, 해석상 여지가 있는 부분만 주석으로 덧붙입니다. */
(function () {
  var calc = document.getElementById('dcalc');
  if (!calc) return;

  var NOTES = {
    a: '기간은 해고된 다음 날부터 세므로 마지막 날은 해고된 날과 같은 날짜입니다. 공휴일은 반영하지 않았습니다. 말일이 공휴일이면 관할 노동위원회 기준을 확인해 주세요.',
    b: '근로기준법 제36조의 지급 기한입니다. 말일이 휴일이면 다음 영업일까지 인정될 수 있습니다.',
    c: '기간은 퇴직한 다음 날부터 세므로 마지막 날은 퇴직한 날과 같은 날짜입니다(민법 제157조·제160조). 12개월은 신청할 수 있는 기간(수급기간)이며, 실제로 받는 일수(소정급여일수)는 가입기간과 연령에 따라 다릅니다(120~270일).'
  };

  calc.addEventListener('submit', function (e) {
    e.preventDefault();
    var sel = calc.querySelector('[name=sit]');
    var base = calc.querySelector('[name=base]').value;
    var out = document.getElementById('dres');
    var opt = sel.options[sel.selectedIndex];
    var parts = opt.value.split('|');
    var key = parts[0], kind = parts[1], num = Number(parts[2]), label = parts[3];

    if (!base) {
      out.hidden = false;
      out.innerHTML = '<b>기준일을 입력해 주세요.</b>';
      return;
    }

    var p = base.split('-').map(Number);
    var t = new Date(p[0], p[1] - 1, p[2]);
    if (kind === 'm') {
      var day = t.getDate();
      t.setMonth(t.getMonth() + num);
      if (t.getDate() !== day) t.setDate(0); // 말일 보정
    } else {
      t.setDate(t.getDate() + (kind === 'd' ? num : -num));
    }

    var shifted = '';
    if (key === 'a') {
      var w = t.getDay();
      if (w === 6) {
        t.setDate(t.getDate() + 2);
        shifted = ' (토요일이라 다음 평일로 옮겼습니다)';
      } else if (w === 0) {
        t.setDate(t.getDate() + 1);
        shifted = ' (일요일이라 다음 평일로 옮겼습니다)';
      }
    }

    var week = ['일', '월', '화', '수', '목', '금', '토'][t.getDay()];
    var date = t.getFullYear() + '년 ' + (t.getMonth() + 1) + '월 ' + t.getDate() + '일 (' + week + ')';

    out.hidden = false;
    out.innerHTML = '<b>' + label + ': ' + date + '</b>' + shifted +
      '<span class="note">' + NOTES[key] + ' 정확한 기한은 상담에서 확인해 주세요.</span>';
  });
})();
