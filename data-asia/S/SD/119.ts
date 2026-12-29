import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "マチスの作戦" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分のサイドの残り枚数が、相手より多いときにしか使えない。\nこの番、自分が使えるサポートの枚数は3枚になる。（このカードをふくむ。）" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482289,
				tcgplayer: 595026,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
