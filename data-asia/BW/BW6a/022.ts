import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ブルンゲル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "体の ほとんどが 海水。 海底には ブルンゲルが 沈めた 船で できた 城が あるという。" },
	stage: "Stage1",
	evolveFrom: { ja: "プルリル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ねばりけ" },
			effect: { ja: "このポケモンがいるかぎり、相手のポケモン全員のにげるために必要なエネルギーは、それぞれ1個ぶん多くなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぶきみなひかり" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568575,
				tcgplayer: 601599,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568575 },
		},
	],
	rarity: "Uncommon",
	dexId: [593],
}

export default card
