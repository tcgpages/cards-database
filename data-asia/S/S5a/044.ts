import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ダクマ",
		'zh-tw': "熊徒弟",
		th: "ดาคุมะ"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: {
		ja: "頭の 白く 長い 体毛を 引っぱると 気合が 高まり 丹田から パワーが 湧きあがる。",
		'zh-tw': "拉緊頭上又白又長的體毛就會變得氣勢高昂，並且由丹田湧出力量。",
		th: "เมื่อดึงขนยาวสีขาวบนหัวจะทำให้จิตวิญญาณนักสู้เพิ่มขึ้นและทำให้พลังเดือดพุ่งออกมาจากท้องน้อย"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "たんれん",
			'zh-tw': "鍛鍊",
			th: "ฝึกฝน"
		},

		effect: {
			ja: "自分の山札から基本エネルギーを1枚選び、このポケモンにつける。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇1張基本能量卡，附於這隻寶可夢身上。並且重洗牌庫。",
			th: "เลือกการ์ดพลังงานพื้นฐาน 1 ใบจากสำรับการ์ดฝ่ายเรา ติดที่โปเกมอนนี้ แล้วสับสำรับการ์ด"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ひじうち",
			'zh-tw': "肘擊",
			th: "ตีศอก"
		},

		damage: 60,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570409 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [891]
}

export default card