import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "モーモーミルク" },
	illustrator: "Ayaka Yoshida",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンを1匹選ぶ。コインを2回投げ、オモテの数×30ダメージぶん、そのポケモンのHPを回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598408,
				cardmarket: 470989,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
