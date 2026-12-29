import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "フウロ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札からトレーナーズを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568504,
				tcgplayer: 601671,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568504,
				tcgplayer: 601671,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
