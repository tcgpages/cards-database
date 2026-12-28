import { Card } from "../../../interfaces"
import Set from "../SMH"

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
				cardmarket: 565007,
				tcgplayer: 599346,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
