import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "クヌギダマ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "きのみに そっくり。まちがわれて とりポケモンに つつかれてしまうが かたい カラで まもられている。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "じばく" },
			damage: 40,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分にも50ダメージ。おたがいのベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698452,
				tcgplayer: 606917,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698452,
				tcgplayer: 606917,
			},
		},
	],
	rarity: "Common",
	dexId: [204],
}

export default card
