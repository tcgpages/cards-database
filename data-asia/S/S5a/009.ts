import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "メラルバ",
		'zh-tw': "燃燒蟲",
		th: "เมลาร์วา"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: {
		ja: "炎を 使って 身を 守る。 昔の 人々は 太陽に 巣が あると 信じていた。",
		'zh-tw': "會用火焰保護自己。過去的人們相信牠的巢在太陽上。",
		th: "ใช้เปลวเพลิงปกป้องตัวเอง ผู้คนในสมัยก่อนเคยเชื่อว่ามีรังอยู่บนดวงอาทิตย์"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ニトロチャージ",
			'zh-tw': "蓄能焰襲",
			th: "ไนโตรชาร์จ"
		},

		effect: {
			ja: "自分の山札から炎エネルギーを1枚選び、このポケモンにつける。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇1張【火】能量卡，附於這隻寶可夢身上。並且重洗牌庫。",
			th: "เลือกการ์ดพลังงาน [ไฟ] 1 ใบจากสำรับการ์ดฝ่ายเรา ติดที่โปเกมอนนี้ แล้วสับสำรับการ์ด"
		},

		damage: 10,
		cost: ["Fire"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570374 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [636]
}

export default card