import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,
	name: { ja: "マリィのプライド" },
	illustrator: "Souichirou Gunjima",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、ベンチポケモンにつける。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 588129,
				tcgplayer: 596039,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
