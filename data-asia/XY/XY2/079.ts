import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンだいすきクラブ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札からたねポケモンを2枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564382,
				tcgplayer: 603388,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564382 },
		},
	],
	rarity: "Uncommon",
}

export default card
