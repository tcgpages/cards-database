import { Card } from "../../../interfaces"
import Set from "../Em"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンサーキュレーター" },
	illustrator: "Hideaki Hakozaki",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669163,
				tcgplayer: 608720,
			},
		},
	],
	rarity: "None",
}

export default card
