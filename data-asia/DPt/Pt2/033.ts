import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ウォッシュロトム" },
	illustrator: "Hiroki Fuchino",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Basic",
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ウォッシュシフト" },
			effect: { ja: "自分の番に1回使える。この番の終わりまで、このポケモンのタイプは水タイプになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "あらいおとす" },
			cost: ["Colorless"],
			effect: { ja: "自分のベンチポケモン全員から、ダメージカウンターをそれぞれ3個ずつとる。" },
		},
		{
			name: { ja: "だっすい" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、その間に出たオモテの数ぶんのカードを、相手の手札からオモテを見ないでトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678113,
				tcgplayer: 607232,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678113 },
		},
	],
	rarity: "Uncommon",
	dexId: [479],
}

export default card
