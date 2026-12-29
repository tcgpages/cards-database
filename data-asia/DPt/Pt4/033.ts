import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "サンダーG" },
	illustrator: "Ryota Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Basic",
	level: 60,

	attacks: [
		{
			name: { ja: "チャージビーム" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュのエネルギーを1枚、自分につける。" },
		},
		{
			name: { ja: "らいげき" },
			damage: 40,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "のぞむなら、自分の雷エネルギーをすべてトラッシュしてよい。その場合、このワザのダメージは「80」になる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676166 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676166 },
		},
	],
	rarity: "Holo Rare",
	dexId: [145],
	suffix: "SP",
}

export default card
