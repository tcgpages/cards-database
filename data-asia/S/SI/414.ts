import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "れんげきエネルギー",
		'zh-tw': "連擊能量"
	},

	category: "Energy",

	effect: {
		ja: "このカードは「れんげき」のポケモンにしかつけられず、「れんげき」のポケモン以外についているなら、トラッシュする。\nこのカードは、ポケモンについているかぎり、水闘の2つのタイプのエネルギー2個ぶんとしてはたらく。",
		'zh-tw': "這張卡只可附於「連擊」寶可夢身上，若附於「連擊」寶可夢以外的寶可夢身上，則將其丟棄。 只要這張卡附於寶可夢身上，視為提供2個【水】【鬥】2種屬性的能量。"
	},

	energyType: "Special",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588124,
				tcgplayer: 596033,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 596034 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card