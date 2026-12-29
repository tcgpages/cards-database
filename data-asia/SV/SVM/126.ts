import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーシール" },
	illustrator: "Ayaka Yoshida",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分のトラッシュから基本エネルギーを1枚選び、ベンチポケモンにつける。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801369,
				tcgplayer: 630280,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
