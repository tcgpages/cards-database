import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "みがわりロボ（フレア団ギア）" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、HP30の無タイプのたねポケモンとして、場に出すことができる。\n自分の番の中でなら、場に出ているこのカードをトラッシュしてよい。\nこのカードは、にげられない。このカードがきぜつしても、相手はサイドをとれない。",
	},

	variants: [
		{
			type: "reverse",
			foil: "mirror",
		},
	],
	rarity: "Promo",
}

export default card
