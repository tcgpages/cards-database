import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンだいすきクラブ" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札にあるたねポケモンを2枚まで、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598413,
				cardmarket: 471014,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
