import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "シュシュプ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 40,
	types: ["Fairy"],

	description: { ja: "昔の 貴婦人たちは 香水の かわりに 好みの 香りを 出す シュシュプを 連れていたという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563429,
				tcgplayer: 604117,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563429 },
		},
	],
	rarity: "Common",
	dexId: [682],
}

export default card
