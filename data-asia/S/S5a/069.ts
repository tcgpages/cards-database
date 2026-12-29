import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "トウキ",
		'zh-tw': "藤樹",
		th: "โทกิ"
	},

	illustrator: "Megumi Mizutani",
	category: "Trainer",

	effect: {
		ja: "自分の山札から「れんげき」のたねポケモンを3枚まで選び、ベンチに出す。そして山札を切る。",
		'zh-tw': "從自己的牌庫選擇最多3張「連擊」【基礎】寶可夢卡，放置於備戰區。並且重洗牌庫。",
		th: "เลือกการ์ดโปเกมอน [พื้นฐาน] ที่เป็นโปเกมอน จากสำรับการ์ดฝ่ายเราได้สูงสุด 3 ใบ วางบนเบนช์ แล้วสับสำรับการ์ด"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570434 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card