import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "めずらしい化石" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、HP70の無タイプのたねポケモンとして、場に出すことができる。\n自分の番の中でなら、場に出ているこのカードをトラッシュしてよい。\nこのカードは、特殊状態にならず、にげられない。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568797 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
}

export default card
