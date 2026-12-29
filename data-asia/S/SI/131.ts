import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "チョンチー",
		'zh-tw': "燈籠魚"
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "エレキボール",
			'zh-tw': "電球"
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
	description: { ja: "暗い 海底では いつも 点滅している 触手の 灯り だけが 通信手段。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587841,
				tcgplayer: 595678,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [170]
}

export default card