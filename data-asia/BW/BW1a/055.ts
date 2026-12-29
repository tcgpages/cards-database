import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "レシラム" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げきりん" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
		{
			name: { ja: "あおいほのお" },
			damage: 120,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570045,
				tcgplayer: 600825,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 570045 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [643],
}

export default card
