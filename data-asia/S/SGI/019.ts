import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "ボスの指令（フラダリ）" },
	illustrator: "Ryuta Fuse",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564276,
				tcgplayer: 593950,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
