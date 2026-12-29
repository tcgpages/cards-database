import { Card } from "../../../interfaces"
import Set from "../S6a"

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

	description: {
		ja: "悠然と 海を 泳ぐ。 食べ残しを 狙った テッポウオが くっついていても 気にしていない。",
		'zh-tw': "悠然地暢游在大海中。就算有覬覦食物殘渣的鐵炮魚吸附在自己身上也毫不在意。"
	},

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
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570481 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [226]
}

export default card