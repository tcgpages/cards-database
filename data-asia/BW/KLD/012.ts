import { Card } from "../../../interfaces"
import Set from "../KLD"

const card: Card = {
	set: Set,
	name: { ja: "ゴツゴツメット" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを2個のせる。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604839,
				cardmarket: 568951,
			},
		},
	],
	rarity: "None",
}

export default card
