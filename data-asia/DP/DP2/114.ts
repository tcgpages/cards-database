import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "夜のメンテナンス" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから、ポケモンと基本エネルギーを合計3枚まで選び、相手プレイヤーに見せてから、山札にもどす。その後、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699108 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699108,
				tcgplayer: 605855,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
