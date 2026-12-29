import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "チュリネ",
		'zh-tw': "百合根娃娃",
		th: "จูริเน"
	},

	illustrator: "Mika Pikazo",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: {
		ja: "綺麗な 水と 土を 好む。 棲み処の 環境が 悪くなると 新たな土地へと 群れで 引っ越す。",
		'zh-tw': "喜歡乾淨的水和土壤。如果棲息地的環境變差，就會成群遷移到新的地方。",
		th: "ชื่นชอบน้ำและดินที่สะอาด เมื่อสภาพแวดล้อมของบริเวณที่อยู่อาศัยสกปรกขึ้น จะย้ายหาที่อยู่ใหม่กันเป็นฝูง"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "タネばくだん",
			'zh-tw': "種子炸彈",
			th: "ระเบิดเมล็ดพืช"
		},

		damage: 20,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570370 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [548]
}

export default card