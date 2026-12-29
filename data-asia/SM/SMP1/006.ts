import { Card } from "../../../interfaces"
import Set from "../SMP1"

const card: Card = {
	set: Set,
	name: { ja: "ワンリキー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "きたえるのが 大好き。 日に日に 膨れていく 筋肉を ながめて ますます トレーニングに 励むぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ばくれつチョップ" },
			damage: 50,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565127,
				tcgplayer: 597536,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [66],
}

export default card
