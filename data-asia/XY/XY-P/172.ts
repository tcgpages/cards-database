import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーリセット" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の場のポケモンについているエネルギーを好きなだけ選び、自分の手札にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602076,
				cardmarket: 553568,
			},
		},
	],
	rarity: "Promo",
}

export default card
