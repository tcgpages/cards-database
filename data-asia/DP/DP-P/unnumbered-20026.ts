import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴージャスボール" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の山札の「ポケモン（ポケモンLV.Xはのぞく）」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。\n自分のトラッシュに、すでに別の「ゴージャスボール」があるなら、このカードは使えない。",
	},

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: { tcgplayer: 617329 },
		},
	],
	rarity: "Promo",
}

export default card
