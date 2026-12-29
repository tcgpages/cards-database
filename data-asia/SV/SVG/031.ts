import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "スーパーエネルギー回収" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、自分の手札を2枚トラッシュしなければ使えない。\n自分のトラッシュから基本エネルギーを4枚まで選び、相手に見せて、手札に加える。（このカードの効果でトラッシュしたエネルギーは選べない。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744994,
				tcgplayer: 589061,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
