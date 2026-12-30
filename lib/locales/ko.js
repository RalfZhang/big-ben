// Korean: Seoul time (no DST), 12-hour clock, 1–12 strikes.
// 뎅 is a big bell. Don't use 댕 (a small bell) or 땡 (also the "wrong answer" sound on TV).
// "X가 N시를 알려드립니다" is how Korean radio announces the time.
import mt from 'moment-timezone';

import { localTime, now } from '../text.js';

const tz = 'Asia/Seoul';
const percent = new Intl.NumberFormat('ko-KR', { style: 'percent', maximumFractionDigits: 3 });
const date = new Intl.DateTimeFormat('ko-KR', { timeZone: tz, dateStyle: 'full' });

// Includes the object particle, because it changes with the last sound: 3시를, 정오를, but 자정을
function spoken(hour) {
  if (hour === 0) return '자정을';
  if (hour === 12) return '정오를';
  return `${hour < 12 ? '오전' : '오후'} ${hour % 12}시를`;
}

export default {
  code: 'ko',
  tz,
  brand: '빅벤',
  booting: '시작하는 중…',

  // Say 한국 시간 (Korea time): Big Ben is in London, so readers could take it for London time.
  // The 이 after the brand fits 빅벤. A name that ends in a vowel needs 가
  hourly(brand, at) {
    const { hour, year, progress } = localTime(at, tz);
    return Array(hour % 12 || 12).fill('뎅!').join(' ')
      + ` ${brand}이 한국 시간 ${spoken(hour)} 알려드립니다. ${year}년도 어느새 ${percent.format(progress / 100)}가 지나갔습니다.`;
  },

  clock(brand, at = now()) {
    const local = mt(at).tz(tz);
    return `뎅! ${brand}이 한국 시간 ${local.hour() < 12 ? '오전' : '오후'} ${local.format('h시 m분 s초')}를 알려드립니다. `
      + `오늘은 ${date.format(at.valueOf())}입니다.`;
  },
};
