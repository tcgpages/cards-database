import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カラカラ",
		'zh-tw': "卡拉卡拉"
	},

	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "たたく",
			'zh-tw': "敲擊"
		},

		damage: 10,
		cost: ["Fighting"]
	}, {
		name: {
			ja: "ずつき",
			'zh-tw': "頭錘"
		},

		damage: 30,
		cost: ["Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "母親の ホネを 被っているので 素顔も 表情も わからない。 ただ いつも ずっと 泣いているぞ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587924,
				tcgplayer: 595779,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [104]
}

export default card