import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ロストワールド" },
	illustrator: "Hideaki Hakozaki",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分の番に、相手側のロストゾーンにポケモンが6枚以上あるなら、対戦を終了し、自分の勝ちを宣言できる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668974,
				tcgplayer: 608659,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
