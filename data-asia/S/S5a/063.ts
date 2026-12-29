import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "おむかえちょうちん",
		'zh-tw': "渡魂燈籠",
		th: "โคมไฟต้อนรับ"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "自分のトラッシュから「いちげき」のサポートを1枚選び、相手に見せて、手札に加える。",
		'zh-tw': "從自己的棄牌區選擇1張「一擊」支援者卡，在給對手看過後加入手牌。",
		th: "เลือกการ์ดซัพพอร์ต 1 ใบจากตำแหน่งทิ้งการ์ดฝ่ายเรา ให้ฝ่ายตรงข้ามดูแล้วนำขึ้นมือ"
	},

	trainerType: "Item",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570428 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card