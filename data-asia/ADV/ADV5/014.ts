import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "マルノーム" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ゴクリン" },

	attacks: [
		{
			name: { ja: "ドわすれ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "まるのみ" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 783922 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 783922 },
		},
	],
	rarity: "Rare",
	dexId: [317],
}

export default card
