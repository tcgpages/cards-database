import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "どくバリ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをどくにする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598171,
				cardmarket: 468844,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
