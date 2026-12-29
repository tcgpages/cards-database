import { Card } from "../../../interfaces"
import Set from "../SVJL"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "GIDORA",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "戦いで 気持ちが たかぶると  灼熱の 炎を 吹きながら  あたりを 燃やしてまわる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "だいもんじ" },
			damage: 90,
			cost: ["Fire", "Fire", "Fire"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770846,
				tcgplayer: 588626,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [5],
}

export default card
