import { Card } from "../../../interfaces"
import Set from "../BW6a"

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
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 568763 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568763,
				tcgplayer: 601592,
			},
		},
	],
	rarity: "Secret Rare",
}

export default card
