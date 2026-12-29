import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "メタモン" },
	illustrator: "HiRON",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "全身の 細胞を 組み換えて みたもの そっくりに 変身するが 力が 抜けると 元に戻る。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "へんしん" },
			effect: {
				ja: "このポケモンは、自分の番に、手札からたねポケモンをこのカードの上にかさねて、そのポケモンになれる。（このポケモンについていたカード・ダメカン・特殊状態・効果などは、すべてかさねたポケモンに引きつぐ。）",
			},
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 568489 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 568489 },
		},
	],
	rarity: "Rare",
	dexId: [132],
}

export default card
