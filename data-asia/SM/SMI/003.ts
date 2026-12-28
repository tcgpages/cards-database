import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "レシラム" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "炎で 世界を 燃やしつくせる 伝説の ポケモン。 真実の 世界を 築く 人を 助ける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げきりん" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ追加。" },
		},
		{
			name: { ja: "しゃくねつのいぶき" },
			damage: 130,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564843,
				tcgplayer: 596673,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [643],
}

export default card
