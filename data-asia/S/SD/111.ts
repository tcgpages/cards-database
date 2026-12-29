import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ダンペイ" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。相手プレイヤーとジャンケンをし、自分が勝ったなら、さらに2枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482249,
				tcgplayer: 595018,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
