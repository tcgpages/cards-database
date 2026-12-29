import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "メノクラゲ",
		'zh-tw': "瑪瑙水母",
		th: "เมโนคุราเกะ"
	},

	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: {
		ja: "身体の ９９パーセントが 水分。 残りの １パーセントに 毒素を 作る 器官が あるのだ。",
		'zh-tw': "身體的９９％是水分。剩下的１％之中包含了用來製造毒素的器官。",
		th: "ร่างกาย 99 เปอร์เซ็นต์เป็นน้ำ อีก 1 เปอร์เซ็นต์ที่เหลือเป็นอวัยวะสร้างสารพิษ"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひっぱたく",
			'zh-tw': "重摑",
			th: "ตบแรง"
		},

		damage: 30,
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570376 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [72]
}

export default card