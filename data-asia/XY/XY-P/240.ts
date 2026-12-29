import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "マタドガス" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "ごくまれに 突然変異で 双子の 小さい ドガースが 連結したまま 出ることがある。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドガース" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふゆう" },
			effect: { ja: "このポケモンにエネルギーがついているなら、このポケモンのにげるために必要なエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "えんまく" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602144,
				cardmarket: 553913,
			},
		},
	],
	rarity: "Promo",
	dexId: [110],
}

export default card
