import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ローズ" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のトラッシュから基本エネルギーを2枚まで選び、自分の「ポケモンVMAX」1匹につける。その後、自分の手札をすべてトラッシュする。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568816 },
		},
	],
	regulationMark: "D",
	rarity: "Ultra Rare",
}

export default card
