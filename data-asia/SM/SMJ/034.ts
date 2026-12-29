import { Card } from "../../../interfaces"
import Set from "../SMJ"

const card: Card = {
	set: Set,
	name: { ja: "せせらぎの丘" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の山札にある水または闘タイプのたねポケモンを1枚、ベンチに出してよい。その場合、山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564839,
				tcgplayer: 596629,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
