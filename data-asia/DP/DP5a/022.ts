import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ドククラゲ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "８０ほんの しょくしゅを もつ。 えものを からめとり どくで よわるまで ぜったいに にがさない。" },
	stage: "Stage1",
	evolveFrom: { ja: "メノクラゲ" },
	level: 37,

	attacks: [
		{
			name: { ja: "しょくしゅでいたぶる" },
			cost: [],
			effect: {
				ja: "相手のトラッシュのエネルギーを2枚まで選び、相手のポケモンに好きなようにつける。その後、エネルギーをつけたポケモン全員に、それにつけたエネルギーの枚数×20ダメージ。",
			},
		},
		{
			name: { ja: "きけんなどくそ" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーの数が、相手のエネルギーの数より少ないなら、相手をどくとマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698471,
				tcgplayer: 606935,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698471,
				tcgplayer: 606935,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [73],
}

export default card
