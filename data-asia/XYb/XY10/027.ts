import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ミュウ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "遺伝子には すべての ポケモンの 情報が 含まれているので あらゆる 技が 使えるという。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "はじまりのきおく" },
			effect: { ja: "このポケモンは、自分の場のたねポケモンが持つワザをすべて使える。［ワザを使うためのエネルギーは必要。］" },
		},
	],

	attacks: [
		{
			name: { ja: "エンカウント" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562969,
				tcgplayer: 602911,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562969 },
		},
	],
	rarity: "Rare",
	dexId: [151],
}

export default card
