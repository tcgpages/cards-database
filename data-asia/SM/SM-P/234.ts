import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "エネコロロ" },
	illustrator: "0313",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "美しい 毛並みを 持ち 女性トレーナーに 大人気。 決まった 住処を 持たない。" },
	stage: "Stage1",
	evolveFrom: { ja: "エネコ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "フレンドサーチ" },
			effect: { ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分のトラッシュにあるサポートを2枚、相手に見せてから、手札に加える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ねこキック" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598311,
				cardmarket: 469754,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [301],
}

export default card
