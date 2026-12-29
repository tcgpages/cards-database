import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "フワンテ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "ひとや ポケモンの たましいが かたまって うまれた ポケモン。ジメジメした きせつが だいすき。" },
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "かぜではこぶ" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、自分のベンチポケモン1匹と、そのポケモンについているすべてのカードを、自分の山札にもどす。その後、山札を切る。" },
		},
		{
			name: { ja: "あやしいかぜ" },
			damage: 10,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにし、次の相手の番、相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [425],
}

export default card
