import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ペパー" },
	illustrator: "GIDORA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から「グッズ」と「ポケモンのどうぐ」を1枚ずつ選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807579,
				tcgplayer: 676141,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
