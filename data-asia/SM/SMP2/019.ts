import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "プリン" },
	illustrator: "Framestore",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "デパートの 寝具コーナーには プリンの 不思議な 子守唄を 収録した ＣＤが 売られている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いやしのうた" },
			cost: ["Fairy"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596458 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [39],
}

export default card
