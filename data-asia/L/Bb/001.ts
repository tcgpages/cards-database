import { Card } from "../../../interfaces"
import Set from "../Bb"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "しろい しっぽが おおきくなると いろがついて 6ぽんに わかれる。 だきしめると ほんのり あたたかい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひばな" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについている炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669885,
				tcgplayer: 609435,
			},
		},
	],
	rarity: "None",
	dexId: [37],
}

export default card
