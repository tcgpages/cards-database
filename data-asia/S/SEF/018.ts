import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "ボスの指令（フラダリ）" },
	illustrator: "Ryuta Fuse",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523700,
				tcgplayer: 594302,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
