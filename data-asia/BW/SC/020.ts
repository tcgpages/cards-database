import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "カミツレ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から「ポケモンのどうぐ」を3枚選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567618,
				tcgplayer: 602865,
			},
		},
	],
	rarity: "Common",
}

export default card
