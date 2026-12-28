import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ゴース" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "からだの 95パーセントが ガスで できている ポケモン。 きょうふうに ふきとばされてしまう。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "いたみがえし" },
			cost: ["Psychic"],
			effect: { ja: "自分のダメージカウンターを1個とり、相手のポケモン1匹にのせる。" },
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
	rarity: "Common",
	dexId: [92],
}

export default card
