import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴンZG" },
	illustrator: "Nobuyuki Fujimoto",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Basic",
	level: 56,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ダウジングコード" },
			effect: {
				ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分のトラッシュの「ポケモンのどうぐ」を2枚まで選び、相手プレイヤーに見せてから、山札にもどす。その後、山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "おそいかかる" },
			damage: "20+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676225,
				tcgplayer: 607708,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676225 },
		},
	],
	rarity: "Rare",
	dexId: [474],
	suffix: "SP",
}

export default card
