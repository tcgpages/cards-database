import { Card } from "../../../interfaces"
import Set from "../SC2"

const card: Card = {
	set: Set,
	name: { ja: "スマホロトム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から5枚見て、その中からカードを1枚選ぶ。残りのカードを山札にもどして切り、選んだカードを山札の上にもどす。" },

	variants: [{ type: "normal" }],
	regulationMark: "D",
	rarity: "None",
}

export default card
