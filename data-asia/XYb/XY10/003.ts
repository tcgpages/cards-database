import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ミノマダム" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "ミノムッチから 進化したとき ミノが 体の 一部に なった。 一生 ミノを 脱ぐことはない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ" },

	attacks: [
		{
			name: { ja: "ソーラーレイ" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「20」回復する。" },
		},
		{
			name: { ja: "はっぱぎり" },
			damage: "60+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562945,
				tcgplayer: 602887,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562945 },
		},
	],
	rarity: "Common",
	dexId: [413],
}

export default card
