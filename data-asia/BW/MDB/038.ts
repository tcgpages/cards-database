import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "ゴツゴツメット" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを2個のせる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604820,
				cardmarket: 568247,
			},
		},
	],
	rarity: "None",
}

export default card
