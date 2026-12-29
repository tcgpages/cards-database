import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ローズ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のトラッシュから基本エネルギーを2枚まで選び、自分の「ポケモンVMAX」1匹につける。その後、自分の手札をすべてトラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568802 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
