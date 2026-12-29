import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "クイタラン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "しっぽの 穴から 空気を  取りこみ 炎を 燃やす。 穴を  塞がれると 具合が 悪くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひだね" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "なめやきファイヤー" },
			damage: 130,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "コインを3回投げ、ウラの数ぶん、このポケモンについているエネルギーを選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801246,
				tcgplayer: 630173,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [631],
}

export default card
