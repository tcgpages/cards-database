import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "プライムキャッチャー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、自分のバトルポケモンをベンチポケモンと入れ替える。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807562,
				tcgplayer: 632802,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
