import { Card } from "../../../interfaces"
import Set from "../MA"

const card: Card = {
	set: Set,
	name: { ja: "ミツルの思いやり" },
	illustrator: "Iori Suzuki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の「メガシンカex」1匹のHPを、すべて回復する。その後、回復したポケモンについているエネルギーを、すべて手札にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 737278 },
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
