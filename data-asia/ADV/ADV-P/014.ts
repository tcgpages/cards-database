import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "だい3のめ" },
			cost: ["Colorless"],
			effect: { ja: "自分のエネルギーを1個トラッシュし、自分の山札からカードを3枚引く。" },
		},
		{
			name: { ja: "サイコウェーブ" },
			damage: "10×",
			cost: ["Psychic"],
			effect: { ja: "相手のエネルギー×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613610,
				cardmarket: 571001,
			},
		},
	],
	rarity: "Promo",
	dexId: [385],
}

export default card
