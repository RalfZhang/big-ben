// Japanese: Tokyo time (no DST), 12-hour clock, 1–12 strikes. ゴーン is the sound of a big bell.
// "X が N 時をお知らせします" is how Japanese radio and the 117 phone service announce the time.
// They also say 正午 for noon and 午前0時 for midnight.
import mt from 'moment-timezone';

import { localTime, now } from '../text.js';

const tz = 'Asia/Tokyo';
const percent = new Intl.NumberFormat('ja-JP', { style: 'percent', maximumFractionDigits: 3 });
const date = new Intl.DateTimeFormat('ja-JP', { timeZone: tz, dateStyle: 'full' });

// Hours go 0–11, never 12: 00:05 is 午前0時5分 and 12:05 is 午後0時5分
function spoken(hour) {
  return `${hour < 12 ? '午前' : '午後'}${hour % 12}時`;
}

export default {
  code: 'ja',
  tz,
  brand: 'ビッグベン',
  booting: '起動中…',

  // Say 日本時間 (Japan time): Big Ben is in London, so readers could take it for London time
  hourly(brand, at) {
    const { hour, year, progress } = localTime(at, tz);
    return 'ゴーン！'.repeat(hour % 12 || 12)
      + `${brand}が日本時間の${hour === 12 ? '正午' : spoken(hour)}をお知らせします。`
      + `${year}年も、いつの間にか${percent.format(progress / 100)}が過ぎ去りました。`;
  },

  clock(brand, at = now()) {
    const local = mt(at).tz(tz);
    return `ゴーン！${brand}が日本時間の${spoken(local.hour())}${local.format('m分s秒')}をお知らせします。`
      + `今日は${date.format(at.valueOf())}です。`;
  },
};
