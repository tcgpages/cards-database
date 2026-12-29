import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "フワンテ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",
	level: 16,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かるわざ" },
			effect: { ja: "このポケモンに「ポケモンのどうぐ」がついているなら、このポケモンのにげるエネルギーは、2個ぶん多くなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ばくはつ" },
			damage: 50,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分にも50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690603 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 690603 },
		},
	],
	rarity: "Common",
	dexId: [425],
}

export default card
