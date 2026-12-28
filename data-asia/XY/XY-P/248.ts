import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ビクティニ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "ビクティニが 無限に 生み出す エネルギーを 分け与えてもらうと 全身に パワーが あふれ出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みなぎるほのお" },
			cost: ["Fire"],
			effect: { ja: "自分の山札から炎エネルギーを3枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "フレアシュート" },
			damage: 60,
			cost: ["Fire", "Fire"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602152,
				cardmarket: 553953,
			},
		},
	],
	rarity: "Promo",
	dexId: [494],
}

export default card
