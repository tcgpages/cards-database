import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "マンタイン",
		'zh-tw': "巨翅飛魚"
	},

	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "とびはねる",
			'zh-tw': "彈跳"
		},

		effect: {
			ja: "のぞむなら、このポケモンをベンチポケモンと入れ替える。",
			'zh-tw': "若希望，將這隻寶可夢與備戰寶可夢互換。"
		},

		damage: 20,
		cost: ["Water"]
	}, {
		name: {
			ja: "スプラッシュ",
			'zh-tw': "飛濺"
		},

		damage: 80,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "悠然と 海を 泳ぐ。 食べ残しを 狙った テッポウオが くっついていても 気にしていない。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587801,
				tcgplayer: 595626,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595627 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [226]
}

export default card