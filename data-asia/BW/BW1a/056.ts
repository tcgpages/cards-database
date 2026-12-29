import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいでん" },
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュから雷エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "10まんボルト" },
			damage: 80,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 570046 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 570046 },
		},
	],
	rarity: "Secret Rare",
	dexId: [25],
}

export default card
