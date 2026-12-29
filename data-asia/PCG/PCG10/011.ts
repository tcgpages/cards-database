import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ブースター☆" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "クリムゾンレイ" },
			effect: { ja: "このパワーは、自分の番に、このカードを手札からベンチに出したとき、1回使うことができる。おたがいのバトルポケモン全員を、それぞれやけどにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "かえんほうしゃ" },
			damage: 50,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{
			type: "holo",
			subtype: "unlimited",
		},
	],
	rarity: "Rare Shining",
	dexId: [136],
}

export default card
