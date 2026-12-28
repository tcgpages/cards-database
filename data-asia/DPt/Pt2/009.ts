import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ガーディ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Basic",
	level: 26,

	attacks: [
		{
			name: { ja: "もえあがる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の炎エネルギーを1枚、自分につける。その後、山札を切る。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 50,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678089,
				tcgplayer: 607147,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678089,
				tcgplayer: 607147,
			},
		},
	],
	rarity: "Common",
	dexId: [58],
}

export default card
