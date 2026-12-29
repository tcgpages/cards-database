import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "ミステリアス・パール" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "ウラになっている自分のサイドのオモテをすべて見て、もとにもどす。\nのぞむなら、その中のポケモンを1枚、相手プレイヤーに見せてから、手札に加えてよい。\n手札に加えた場合、このカードはトラッシュせず、オモテにして自分のサイドにおく。",
	},

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: { tcgplayer: 617289 },
		},
	],
	rarity: "Promo",
}

export default card
