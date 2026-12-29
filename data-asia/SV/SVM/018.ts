import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ビクティニ" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "勝利を もたらす ポケモン。  ビクティニを 連れた トレーナーは  どんな 勝負にも 勝てるという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぱたぱた" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を6枚引く。" },
		},
		{
			name: { ja: "やきおとす" },
			damage: 30,
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801245,
				tcgplayer: 630172,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [494],
}

export default card
