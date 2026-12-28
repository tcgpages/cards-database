import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "おおきいマラサダ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンのHPを「20」回復し、特殊状態も1つ回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598167,
				cardmarket: 468824,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
