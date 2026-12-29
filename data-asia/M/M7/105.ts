import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "テレパス超エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、超エネルギー1個ぶんとしてはたらく。\nこのカードを手札から超ポケモンにつけたとき、自分の山札から超タイプのたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。",
	},

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735491 },
		},
	],
	regulationMark: "J",
	rarity: "Ultra Rare",
}

export default card
