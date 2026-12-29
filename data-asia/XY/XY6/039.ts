import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "トゲキッス" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 130,
	types: ["Fairy"],

	description: { ja: "お互いの 存在を 認め合い 無駄に 争わない 人のために さまざまな 恵みを 分け与える。" },
	stage: "Stage2",
	evolveFrom: { ja: "トゲチック" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）進化" },
			effect: { ja: "このカードは、最初の自分の番や出したばかりのポケモンからでも、手札から進化できる。" },
		},
		{
			type: "Ability",
			name: { ja: "てんのめぐみ" },
			effect: {
				ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。自分の山札を上から8枚見て、その中の基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。残りのカードは山札にもどし、山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ようせいのかぜ" },
			damage: 60,
			cost: ["Fairy", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563648 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563648 },
		},
	],
	rarity: "Rare",
	dexId: [468],
}

export default card
