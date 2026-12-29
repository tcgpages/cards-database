import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "デデンネ" },
	illustrator: "kanahei",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "スピー… プフー… デッ デネネッ…!? ピプー…" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねむる" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンをねむりにする。このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "パチッ" },
			damage: "10+",
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563127,
				tcgplayer: 605457,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [702],
}

export default card
