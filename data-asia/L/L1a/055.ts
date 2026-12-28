import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ケンタロス" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "ツノを つきあわせて たたかう。 むれをまもる つよい ケンタロスは キズだらけの ツノを じまんする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "レッドブル" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×30ダメージ。このポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669969,
				tcgplayer: 608057,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669969,
				tcgplayer: 608159,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [128],
}

export default card
