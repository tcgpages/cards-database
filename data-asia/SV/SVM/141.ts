import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ゴツゴツメット" },
	illustrator: "Ayaka Yoshida",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを2個のせる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801384,
				tcgplayer: 630295,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
