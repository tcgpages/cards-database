import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "リザードンEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "メガかくせい" },
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分の山札から「メガリザードンEX」を1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ブレイブファイヤー" },
			damage: 120,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601935,
				cardmarket: 552849,
			},
		},
	],
	rarity: "Promo",
	dexId: [6],
}

export default card
