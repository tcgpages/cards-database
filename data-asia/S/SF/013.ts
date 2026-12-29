import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "ふつうのつりざお" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分のトラッシュからポケモンを2枚までと、基本エネルギーを2枚まで選び、相手に見せて、山札にもどして切る。（ポケモンまたは基本エネルギーのどちらかだけでもよい。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 533987 },
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
