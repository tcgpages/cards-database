import { Card } from "../../../interfaces"
import Set from "../SMG"

const card: Card = {
	set: Set,
	name: { ja: "炸裂バルーン" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "ポケモンについているこのカードは、相手の番の終わりにトラッシュする。\nこのカードをつけているポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを6個のせる。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565033 },
		},
	],
	rarity: "None",
}

export default card
