import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ニャース" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "まるいものが 大好き。 夜な夜な 出かけては 落ちている コインを 拾い 集めて 帰ってくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あとだし" },
			cost: ["Colorless"],
			effect: { ja: "このワザは、後攻プレイヤーの最初の番にだけ使える。相手のポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ひっかく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 562603,
				tcgplayer: 603297,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562603 },
		},
	],
	rarity: "Common",
	dexId: [52],
}

export default card
