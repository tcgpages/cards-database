import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズ☆" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ブルーレイ" },
			effect: {
				ja: "このパワーは、自分の番に、このカードを手札からベンチに出したとき、1回使うことができる。おたがいのバトルポケモン全員のダメージカウンターを、それぞれ3個ずつとりのぞき、特殊状態をすべて回復させる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "うずしお" },
			damage: 40,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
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
	dexId: [134],
}

export default card
