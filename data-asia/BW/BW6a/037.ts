import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ルナトーン" },
	illustrator: "Kouji Tajima",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "月の 満ち欠けと パワーの 増減が 関係 しているらしく 満月の 夜 活発になる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "さきよみ" },
			effect: { ja: "自分の山札を上から2枚見て、好きな順番に入れ替えて、山札の上にもどす。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "いわおとし" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568677,
				tcgplayer: 601600,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568677,
				tcgplayer: 601600,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [337],
}

export default card
