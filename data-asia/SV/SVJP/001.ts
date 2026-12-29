import { Card } from "../../../interfaces"
import Set from "../SVJP"

const card: Card = {
	set: Set,
	name: { ja: "オリジンパルキアV" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "りょういきしはい" },
			cost: ["Water"],
			effect: { ja: "自分の山札からスタジアムを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ハイドロブレイク" },
			damage: 200,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 770896 },
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [484],
}

export default card
