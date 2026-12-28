import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ガルーラ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "おなかの ふくろで こそだてをする。 あんぜんな ときだけ こどもを ふくろから だして あそばせる。" },
	stage: "Basic",
	level: 28,

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "れんぞくパンチ" },
			damage: "20×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698705,
				tcgplayer: 606768,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698705,
				tcgplayer: 606768,
			},
		},
	],
	rarity: "Common",
	dexId: [115],
}

export default card
