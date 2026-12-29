import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ディグダ" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 40,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すながくれ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "ミニじしん" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668957,
				tcgplayer: 608642,
			},
		},
	],
	rarity: "Common",
	dexId: [50],
}

export default card
