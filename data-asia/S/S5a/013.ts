import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "デリバード",
		'zh-tw': "信使鳥",
		th: "เดลิเบิร์ด"
	},

	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: {
		ja: "自分の エサを 人や ポケモンに わける 習性が あるため いつも エサを 探しまわっている。",
		'zh-tw': "因為有跟人類及寶可夢分享自己食物的習性，所以一直都在到處尋找食物。",
		th: "วิ่งหาอาหารไปทั่วอยู่ตลอดเวลาเพราะมีนิสัยชอบแบ่งปันอาหารของตัวเองให้กับมนุษย์และโปเกมอนอื่น"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "スノーアイス",
			'zh-tw': "雪花冰",
			th: "สโนว์ไอซ์"
		},

		damage: 10,
		cost: ["Water"]
	}, {
		name: {
			ja: "とどけもの",
			'zh-tw': "包裹",
			th: "ของนำส่ง"
		},

		effect: {
			ja: "このポケモンと、ついているすべてのカードを、自分の山札にもどす。その後、自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。",
			'zh-tw': "將這隻寶可夢與附加的卡，全部放回自己的牌庫。然後，從自己的牌庫任意選擇1張卡加入手牌。並且重洗牌庫。",
			th: "นำโปเกมอนนี้กับการ์ดทั้งหมดที่ติดอยู่ ใส่กลับสำรับการ์ดฝ่ายเรา จากนั้น เลือกการ์ดที่ชอบจากสำรับการ์ดฝ่ายเรา 1 ใบ นำขึ้นมือ แล้วสับสำรับการ์ด"
		},

		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570378 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [225]
}

export default card