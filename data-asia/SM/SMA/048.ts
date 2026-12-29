import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "むしよけスプレー" },
	illustrator: "Yoshinobu Saito",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565200 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
