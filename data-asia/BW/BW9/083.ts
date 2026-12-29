import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "タマタマ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 30,
	types: ["Grass"],
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ぞうしょく" },
			effect: { ja: "この特性は、このカードがトラッシュにあるなら、自分の番に1回使える。このカードを、自分の手札にもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "タネばくだん" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 567595 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 567595 },
		},
	],
	rarity: "Secret Rare",
	dexId: [102],
}

export default card
