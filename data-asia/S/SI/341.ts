import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カビゴン",
		'zh-tw': "卡比獸"
	},

	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 160,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ヘビーインパクト",
			'zh-tw': "重磅衝擊"
		},

		damage: 80,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "頑丈な 胃袋は カビの 生えたものや 腐ったものを 食べても 壊れることはない。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588051,
				tcgplayer: 595933,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [143]
}

export default card