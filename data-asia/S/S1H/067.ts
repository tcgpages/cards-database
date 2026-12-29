import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "エール団のしたっぱ" },
	illustrator: "nagimiso",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手の場のポケモンについているエネルギーを1個選び、相手の手札にもどす。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568503 },
		},
	],
	regulationMark: "D",
	rarity: "Ultra Rare",
}

export default card
