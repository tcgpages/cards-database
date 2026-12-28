import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ファイトアリーナ" },
	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分のポケモン（「ルールを持つポケモン」をのぞく）全員のHPを、それぞれ「20」回復してよい。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735243 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
}

export default card
