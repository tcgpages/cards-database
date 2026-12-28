import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "れんげきエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは「れんげき」のポケモンにしかつけられず、「れんげき」のポケモン以外についているなら、トラッシュする。\nこのカードは、ポケモンについているかぎり、水闘の2つのタイプのエネルギー2個ぶんとしてはたらく。",
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564279,
				tcgplayer: 593953,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
