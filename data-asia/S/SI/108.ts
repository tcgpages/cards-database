import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ウデッポウ",
		'zh-tw': "鐵臂槍蝦"
	},

	illustrator: "Pani Kobayashi",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "みずでっぽう",
			'zh-tw': "水槍"
		},

		damage: 10,
		cost: ["Water"]
	}, {
		name: {
			ja: "はさむ",
			'zh-tw': "夾住"
		},

		damage: 20,
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "右の ハサミから 水を 噴き出し 移動。 バランスが 悪いので まっすぐ 泳ぐのは 下手くそ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587818,
				tcgplayer: 595647,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595648 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [692]
}

export default card