import { Card } from "../../../interfaces"
import Set from "../SEK"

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
				cardmarket: 523800,
				tcgplayer: 594257,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
