import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ナゾノクサ" },
	illustrator: "Sekio",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "昼間は 太陽を 避けるため  冷たい 地面に もぐっている。  月の光を 浴びて 育つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はっぱカッター" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801228,
				tcgplayer: 630155,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [43],
}

export default card
