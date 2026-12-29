import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "クレセリア" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "クレセリアの 羽を 持って 寝ると 楽しい 夢が 見られると いう。 三日月の化身 と 呼ばれている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "マイウェイ" },
			effect: { ja: "この特性は、場にスタジアムが出ているなら、はたらく。このポケモンのにげるために必要なエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ムーンライトゲイン" },
			damage: 70,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563416,
				tcgplayer: 604070,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563416 },
		},
	],
	rarity: "Common",
	dexId: [488],
}

export default card
