import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "イルミーゼ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あまいかおり" },
			cost: ["Colorless"],
			effect: { ja: "自分のポケモン1匹のHPを「30」回復する。" },
		},
		{
			name: { ja: "バルカンパンチ" },
			damage: "30×",
			cost: ["Grass"],
			effect: { ja: "自分の場の「バルビート」の数ぶんコインを投げ、オモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668940,
				tcgplayer: 608625,
			},
		},
	],
	rarity: "Common",
	dexId: [314],
}

export default card
