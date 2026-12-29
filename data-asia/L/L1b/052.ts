import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "プクリン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "キメこまやかな けがわの もちぬし。 おこらせると どんどん ふくらみ のしかかってくるので ちゅうい。" },
	stage: "Stage1",
	evolveFrom: { ja: "プリン" },

	attacks: [
		{
			name: { ja: "おうふくビンタ" },
			damage: "40×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×40ダメージ。" },
		},
		{
			name: { ja: "ふくらむ" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-10」される。" },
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
				cardmarket: 670045,
				tcgplayer: 608287,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670045,
				tcgplayer: 608358,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [40],
}

export default card
