import { Card } from "../../../interfaces"
import Set from "../SF"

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
			type: "normal",
			thirdParty: { cardmarket: 534087 },
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
