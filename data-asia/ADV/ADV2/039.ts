import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "アーマルド" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "アノプス" },

	attacks: [
		{
			name: { ja: "スライスブレード" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784413 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784413,
				tcgplayer: 613535,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [348],
}

export default card
