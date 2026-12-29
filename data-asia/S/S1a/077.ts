import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ソニア" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札からたねポケモンを2枚まで、または基本エネルギーを2枚まで選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570260 },
		},
	],
	regulationMark: "D",
	rarity: "Ultra Rare",
}

export default card
