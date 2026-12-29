import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "モグリュー",
		'zh-tw': "螺釘地鼠"
	},

	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひっかく",
			'zh-tw': "抓"
		},

		damage: 20,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "ツメで 地中を 掘り進むので 育てた 野菜が 傷むと 農業関係者は 嫌う。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587939,
				tcgplayer: 595795,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [529]
}

export default card