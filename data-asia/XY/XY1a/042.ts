import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ペロッパフ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "わたあめのような 甘くて ベタつく 白い 糸を 出して 相手を 絡め取り 動きを 封じる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ようせいのかぜ" },
			damage: 20,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 564532 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564532,
				tcgplayer: 603120,
			},
		},
	],
	rarity: "Common",
	dexId: [684],
}

export default card
