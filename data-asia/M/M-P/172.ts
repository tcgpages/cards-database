import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "ムク" },
	illustrator: "nagimiso",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札からポケモン（「ルールを持つポケモン」をのぞく）を2枚までトラッシュし、その枚数×3枚ぶん、山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735443 },
		},
	],
	regulationMark: "J",
	rarity: "Promo",
}

export default card
