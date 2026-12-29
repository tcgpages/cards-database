import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "コルニ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から闘ポケモンとグッズをそれぞれ1枚ずつ選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 562799 },
		},
	],
	rarity: "None",
}

export default card
