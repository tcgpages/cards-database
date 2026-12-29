import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "タマタマ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 30,
	types: ["Grass"],

	description: { ja: "テレパシーで 会話をしているため タマタマを 引き離そうとしても すぐに 集まって ６匹になる。" },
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
			type: "normal",
			thirdParty: {
				tcgplayer: 597506,
				cardmarket: 696006,
			},
		},
	],
	rarity: "Promo",
	dexId: [102],
}

export default card
