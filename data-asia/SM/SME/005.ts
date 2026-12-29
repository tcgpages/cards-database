import { Card } from "../../../interfaces"
import Set from "../SME"

const card: Card = {
	set: Set,
	name: { ja: "ルナアーラGX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 230,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "コスモウム" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "かっくう" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ルナジャベリン" },
			damage: 200,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている超エネルギーを、2個トラッシュする。" },
		},
		{
			name: { ja: "レクイエムGX" },
			damage: 250,
			cost: ["Psychic", "Psychic", "Psychic", "Colorless"],
			effect: { ja: "［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 565076,
				tcgplayer: 599047,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [792],
}

export default card
