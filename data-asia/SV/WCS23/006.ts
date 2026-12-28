import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "ズピカ" },
	illustrator: "Pani Kobayashi",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "尻尾を 振って 発電する。 危険を 感じると 頭を 点滅させて 仲間に 伝える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんじは" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723875,
				tcgplayer: 593330,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [938],
}

export default card
