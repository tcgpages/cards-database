import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHK"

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
				cardmarket: 752298,
				tcgplayer: 588743,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
