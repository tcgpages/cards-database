import { Card } from "../../../interfaces"
import Set from "../S1W"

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
			type: "holo",
			thirdParty: { tcgplayer: 568587 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
}

export default card
