import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "やまびこホーン",
		'zh-tw': "山谷回音喇叭",
		th: "แตรเสียงสะท้อน"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "相手のトラッシュからたねポケモンを1枚選び、相手のベンチに出す。",
		'zh-tw': "從對手的棄牌區選擇1張【基礎】寶可夢卡，放置於對手的備戰區。",
		th: "เลือกการ์ดโปเกมอน [พื้นฐาน] 1 ใบจากตำแหน่งทิ้งการ์ดฝ่ายตรงข้าม วางบนเบนช์ฝ่ายตรงข้าม"
	},

	trainerType: "Item",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570429 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card