import { Card } from "../../../interfaces"
import Set from "../MBD"

const card: Card = {
	set: Set,
	name: { ja: "メロエッタ" },
	illustrator: "MINAMINAMI Take",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "特殊な 発声法で 歌う メロディは  聞いた者の 感情を  自在に 操る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いやしのメロディ" },
			cost: ["Psychic"],
			effect: { ja: "自分のベンチの超ポケモン1匹のHPを「120」回復する。" },
		},
		{
			name: { ja: "マジカルショット" },
			damage: 50,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 660150 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [648],
}

export default card
