import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ジュナイパー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "翼に 仕込まれた 矢羽を 番えて放つ。 １００メートル先の 小石も 貫く 精度。" },
	stage: "Stage2",
	evolveFrom: { ja: "フクスロー" },

	attacks: [
		{
			name: { ja: "リーフブレード" },
			damage: "30+",
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージ追加。" },
		},
		{
			name: { ja: "ブレイブバード" },
			damage: 120,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598105,
				cardmarket: 468509,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [724],
}

export default card
