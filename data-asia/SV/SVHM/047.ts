import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
	name: { ja: "シンオウ神殿" },
	illustrator: "Oswaldo KATO",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場のポケモンについている特殊エネルギーの効果はすべてなくなり、無エネルギー1個ぶんとしてはたらく。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752365,
				tcgplayer: 588793,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
