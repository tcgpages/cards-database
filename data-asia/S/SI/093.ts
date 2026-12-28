import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ミズゴロウ",
		'zh-tw': "水躍魚"
	},

	illustrator: "KIYOTAKA OSHIYAMA",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "どろかけ",
			'zh-tw': "擲泥"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "やんちゃげり",
			'zh-tw': "調皮踢"
		},

		damage: 30,
		cost: ["Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "頭の ヒレで 水の 流れを 感じて まわりの 様子を 知る。 岩を 持ち上げる 力持ち。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587803,
				tcgplayer: 595629,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [258]
}

export default card