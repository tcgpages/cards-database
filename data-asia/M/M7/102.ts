import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "マキシの熱血" },
	illustrator: "GOSSAN",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の場の水ポケモンを1匹選び、そのポケモンと、ついているすべてのカードを、山札にもどして切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735488 },
		},
	],
	regulationMark: "J",
	rarity: "Ultra Rare",
}

export default card
