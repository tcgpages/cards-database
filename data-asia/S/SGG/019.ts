import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "いちげきエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは「いちげき」のポケモンにしかつけられず、「いちげき」のポケモン以外についているなら、トラッシュする。\nこのカードは、ポケモンについているかぎり、闘悪の2つのタイプのエネルギー1個ぶんとしてはたらき、このカードをつけているポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。",
	},

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564256,
				tcgplayer: 593930,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
