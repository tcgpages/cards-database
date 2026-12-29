import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "サワロ" },
	illustrator: "nagimiso",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のポケモンを2匹まで選び、HPをそれぞれ「50」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 745001,
				tcgplayer: 589055,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
