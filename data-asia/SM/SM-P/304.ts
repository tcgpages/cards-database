import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "みみなりベル" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをこんらんにする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598381,
				cardmarket: 470079,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
}

export default card
