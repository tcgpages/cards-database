import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "活力の壺" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから「いちげきエネルギー」を2枚まで選び、相手に見せて、山札にもどして切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570460 },
		},
	],
	regulationMark: "E",
	rarity: "Secret Rare",
}

export default card
