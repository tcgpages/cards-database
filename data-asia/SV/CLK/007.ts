import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },

	attacks: [
		{
			name: { ja: "ハイドロスプラッシュ" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
		},
		{
			name: { ja: "はかいこうせん" },
			damage: 80,
			cost: ["Water", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744632,
				tcgplayer: 591881,
			},
		},
	],
	rarity: "None",
	dexId: [130],
}

export default card
