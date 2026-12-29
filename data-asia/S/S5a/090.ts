import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "クララ" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のトラッシュからポケモンを2枚までと、基本エネルギーを2枚まで選び、相手に見せて、手札に加える。（ポケモンまたは基本エネルギーのどちらかだけでもよい。）" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570455 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
}

export default card
