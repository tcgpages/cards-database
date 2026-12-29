import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "エネコロロ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "美しい 毛並みを 持ち 女性トレーナーに 大人気。 決まった 住処を 持たない。" },
	stage: "Stage1",
	evolveFrom: { ja: "エネコ" },

	attacks: [
		{
			name: { ja: "リプレイス" },
			cost: ["Colorless"],
			effect: { ja: "自分の場のポケモンについているエネルギーを好きなだけ選び、自分のポケモンに好きなようにつけ替える。" },
		},
		{
			name: { ja: "じゃれつく" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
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
				cardmarket: 563809,
				tcgplayer: 603738,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563809,
				tcgplayer: 603738,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [301],
}

export default card
