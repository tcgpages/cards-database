import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "シシコ",
		'zh-tw': "小獅獅"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひだね",
			'zh-tw': "火種"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "血気盛んで 好奇心旺盛。 怒ったり 戦いが 始まると 短い たてがみは 熱くなる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587776,
				tcgplayer: 595597,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [667]
}

export default card