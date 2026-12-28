import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ヒトモシ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "明かりを 灯して 道案内を するように 見せかけながら 生命力を 吸い取っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ともだちをさがす" },
			cost: ["Fire"],
			effect: { ja: "自分の山札にある炎ポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598389,
				cardmarket: 470119,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [607],
}

export default card
