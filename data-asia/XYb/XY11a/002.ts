import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "コノハナ" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "森の 奥深くに 生息。 頭の 葉っぱで 笛を 作り 不安に させる 音色を 出す。" },
	stage: "Stage1",
	evolveFrom: { ja: "タネボー" },

	attacks: [
		{
			name: { ja: "かたくなる" },
			cost: ["Grass"],
			effect: { ja: "次の相手の番、このポケモンは「60」以下のワザのダメージを受けない。" },
		},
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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562620,
				tcgplayer: 603236,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562620 },
		},
	],
	rarity: "Common",
	dexId: [274],
}

export default card
