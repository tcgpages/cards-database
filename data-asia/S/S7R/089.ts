import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "嵐の山脈" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の山札から雷または竜タイプのポケモンを1枚選び、ベンチに出してよい。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569501 },
		},
	],
	regulationMark: "E",
	rarity: "Secret Rare",
}

export default card
