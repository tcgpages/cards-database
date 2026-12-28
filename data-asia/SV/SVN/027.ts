import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "マキシマムベルト" },
	illustrator: "inose yukie",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが使うワザの、相手のバトル場の「ポケモンex」へのダメージは「+50」される。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 807569,
				tcgplayer: 632811,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
