import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "セラピーエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、無エネルギー1個ぶんとしてはたらく。\nこのカードをつけているポケモンはねむり・マヒ・こんらんにならず、受けているねむり・マヒ・こんらんは、すべて回復する。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801418,
				tcgplayer: 630329,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
