import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "コルニ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から闘ポケモンとグッズをそれぞれ1枚ずつ選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564157,
				tcgplayer: 603488,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564157 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
