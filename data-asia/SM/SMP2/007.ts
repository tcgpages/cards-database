import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "リザードンGX" },
	illustrator: "Framestore",
	category: "Pokemon",
	hp: 250,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "あばれちらかす" },
			cost: ["Fire"],
			effect: { ja: "自分の山札を上から8枚トラッシュし、その中にある炎エネルギーをすべて、このポケモンにつける。" },
		},
		{
			name: { ja: "ばくねつほう" },
			damage: 200,
			cost: ["Fire", "Fire", "Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ヒートバーンGX" },
			damage: 250,
			cost: ["Fire", "Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の場のポケモン全員についているエネルギーを、1個ずつトラッシュする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596446 },
		},
	],
	regulationMark: "C",
	rarity: "Double rare",
	dexId: [6],
}

export default card
