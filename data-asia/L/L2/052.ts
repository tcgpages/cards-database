import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "メタング" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "2ひきの ダンバルが がったい。 2つの ずのうも じりょくの しんけいで むすばれるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダンバル" },

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 30,
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "ダブルスマッシュ" },
			damage: "50×",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669054,
				tcgplayer: 608846,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669054 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669054,
				tcgplayer: 608927,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669054 },
		},
	],
	rarity: "Uncommon",
	dexId: [375],
}

export default card
