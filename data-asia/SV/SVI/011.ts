import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "グレンアルマex" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 260,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "カルボウ" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "アーマーキャノン" },
			damage: 200,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761031,
				tcgplayer: 593373,
			},
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 593373 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [936],
}

export default card
