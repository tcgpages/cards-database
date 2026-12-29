import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "嵐の山脈" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の山札から雷または竜タイプのたねポケモンを1枚選び、ベンチに出してよい。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681856,
				tcgplayer: 594007,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
