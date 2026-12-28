import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "コモルー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "タツベイ" },

	attacks: [
		{
			name: { ja: "まるまる" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ボールアタック" },
			damage: 50,
			cost: ["Fire", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fire", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784365,
				tcgplayer: 612994,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784365,
				tcgplayer: 612994,
			},
		},
	],
	rarity: "Rare",
	dexId: [372],
}

export default card
