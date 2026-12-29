import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "チョンチー",
		'zh-tw': "燈籠魚",
		th: "ชอนชี"
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: {
		ja: "暗い 海底では いつも 点滅している 触手の 灯り だけが 通信手段。",
		'zh-tw': "在黑暗的海底，觸手上不斷閃爍的亮光是牠唯一的通訊手段。",
		th: "ในก้นมหาสมุทรอันมืดมิด แสงจากหนวดที่กระพริบอย่างต่อเนื่องคือวิธีการเดียวที่ใช้สื่อสารกัน"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "エレキボール",
			'zh-tw': "電球",
			th: "อิเล็กทริกบอล"
		},

		damage: 10,
		cost: ["Lightning"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570385 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [170]
}

export default card