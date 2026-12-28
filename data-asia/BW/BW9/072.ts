import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "カトレア" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札を好きなだけ選び、好きな順番に入れ替えて、山札の下にもどす。その後、もどした枚数ぶん、自分の山札を引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567584,
				tcgplayer: 602710,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567584,
				tcgplayer: 602710,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
