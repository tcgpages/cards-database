import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ターボパッチ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分のトラッシュから基本エネルギーを1枚選び、自分のたねポケモン（「ポケモンGX」をのぞく）につける。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568796 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
