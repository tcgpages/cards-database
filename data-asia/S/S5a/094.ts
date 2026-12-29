import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "うねりの扇" },
	illustrator: "sadaji",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手の場のポケモンについている特殊エネルギーを1個選び、相手の山札の下にもどす。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570459 },
		},
	],
	regulationMark: "E",
	rarity: "Secret Rare",
}

export default card
