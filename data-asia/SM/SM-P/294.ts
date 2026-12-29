import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ミミッキュ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "正体不明。 ボロ布の 中身を みた とある 学者は 恐怖のあまり ショック死した。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "のろう" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンに、ダメカンを1個のせる。" },
		},
		{
			name: { ja: "おどろかす" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、そのカードのオモテを見てから、相手の山札にもどして切る。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598371,
				cardmarket: 470029,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [778],
}

export default card
