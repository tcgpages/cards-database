import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ラッタ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "後ろ足の 指は ３本で 小さな みずかきが ついている。 川を 泳いで わたる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コラッタ" },
	level: 41,

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "かげでかみつく" },
			damage: "60×",
			cost: ["Colorless"],
			effect: { ja: "相手のトラッシュにある特殊エネルギーの枚数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562521,
				tcgplayer: 606155,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [20],
}

export default card
