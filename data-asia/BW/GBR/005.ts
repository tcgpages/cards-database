import { Card } from "../../../interfaces"
import Set from "../GBR"

const card: Card = {
	set: Set,
	name: { ja: "フカマル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Dragon"],

	description: { ja: "大口を 使った 攻撃は 威力 十分だが まだ うまく戦えず 自分も傷つく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すなかけ" },
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "はねとばす" },
			damage: "10+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604861,
				cardmarket: 568962,
			},
		},
	],
	rarity: "None",
	dexId: [443],
}

export default card
