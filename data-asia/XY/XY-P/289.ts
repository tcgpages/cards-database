import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ミニスカートのおすすめ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のベンチのたねポケモンの数ぶん、自分の山札を引く。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602193,
				cardmarket: 554163,
			},
		},
	],
	rarity: "Promo",
}

export default card
