import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ランターン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "チョンチー" },
	level: 39,

	attacks: [
		{
			name: { ja: "らんすいりゅう" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のエネルギーを1個、相手の別のポケモンにつけ替える。（相手のポケモンが1匹なら、この効果はなくなる。）" },
		},
		{
			name: { ja: "あやしいひかり" },
			damage: 40,
			cost: ["Water", "Lightning"],
			effect: { ja: "相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698356,
				tcgplayer: 606978,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698356,
				tcgplayer: 606978,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [171],
}

export default card
