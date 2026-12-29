import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ダーテング" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "コノハナ" },

	attacks: [
		{
			name: { ja: "くうきなげ" },
			damage: "80-",
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、相手のエネルギー×10ダメージぶん、小さくなる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784377,
				tcgplayer: 613574,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784377,
				tcgplayer: 613574,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [275],
}

export default card
