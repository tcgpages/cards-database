import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "キレイハナ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "クサイハナ" },

	attacks: [
		{
			name: { ja: "ミラクルパウダー" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "ソーラービーム" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 783916 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 783916 },
		},
	],
	rarity: "Rare",
	dexId: [182],
}

export default card
