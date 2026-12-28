import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "ヤドキング" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ヤドン" },

	attacks: [
		{
			name: { ja: "マッドキネシス" },
			damage: "30+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "自分についている「超」エネルギーカードの枚数×10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613953,
				cardmarket: 571136,
			},
		},
	],
	rarity: "Promo",
	dexId: [199],
}

export default card
