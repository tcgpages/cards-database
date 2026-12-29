import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "サンダース☆" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "イエローレイ" },
			effect: {
				ja: "このパワーは、自分の番に、このカードを手札からベンチに出したとき、1回使うことができる。おたがいのバトルポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "こうそくいどう" },
			damage: 40,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザによるダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-30" }],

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
	dexId: [135],
}

export default card
