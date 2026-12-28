import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "カラカラ" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "頭に 被った 頭がい骨は 死んだ 母親。 死の 悲しみを 乗り越えたとき 進化する という。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねらいうち" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598331,
				cardmarket: 469829,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [104],
}

export default card
