import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ サンドパン" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "鋼の針を 氷が おおう。 刺さると 深い 傷と 一緒に 凍傷にも なってしまうぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "アローラ サンド" },

	attacks: [
		{
			name: { ja: "メタルクロー" },
			damage: 20,
			cost: ["Metal"],
		},
		{
			name: { ja: "ローリングアタック" },
			damage: "80+",
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598294,
				cardmarket: 469644,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [28],
}

export default card
