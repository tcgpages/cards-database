import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "燃えるスカーフ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている炎ポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをやけどにする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482224,
				tcgplayer: 595013,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
