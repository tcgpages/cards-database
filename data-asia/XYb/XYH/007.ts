import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "エルフーン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "どんなに 細い すきまでも 風のように 潜り抜けてしまう。 白い 毛玉を 残していく。" },
	stage: "Stage1",
	evolveFrom: { ja: "モンメン" },

	attacks: [
		{
			name: { ja: "ライトステップ" },
			damage: 40,
			cost: ["Fairy"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562871,
				tcgplayer: 605426,
			},
		},
	],
	rarity: "None",
	dexId: [547],
}

export default card
