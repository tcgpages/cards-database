import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ダークライ",
		'zh-tw': "達克萊伊"
	},

	illustrator: "Uta",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ダークカッター",
			'zh-tw': "暗黑利刃"
		},

		damage: 90,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "人々を 深い 眠りに 誘い 夢を 見せる 能力を 持つ。 新月の 夜に 活動する。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587980,
				tcgplayer: 595841,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595842 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [491]
}

export default card