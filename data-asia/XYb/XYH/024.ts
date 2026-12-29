import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "ミニスカートのおすすめ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のベンチのたねポケモンの数ぶん、自分の山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562916,
				tcgplayer: 605436,
			},
		},
	],
	rarity: "None",
}

export default card
