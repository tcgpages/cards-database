import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "スイクン" },
	illustrator: "Yoshinobu Saito",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "一瞬で 汚く 濁った 水も 清める 力を 持つ。 北風の 生まれ変わり という。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スパイラルドレイン" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "オーロラビーム" },
			damage: 80,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560384,
				tcgplayer: 606049,
			},
		},
	],
	rarity: "None",
	dexId: [245],
}

export default card
