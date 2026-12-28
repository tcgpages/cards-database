import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "オノノクス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Dragon"],

	description: { ja: "キバの 破壊力は 抜群。 太く硬い 鋼鉄の 柱も いとも 簡単に 切りさけるのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "オノンド" },

	attacks: [
		{
			name: { ja: "ドラゴンアックス" },
			damage: "40×",
			cost: ["Metal"],
			effect: { ja: "このポケモンについている鋼エネルギーの数×40ダメージ。" },
		},
		{
			name: { ja: "はしゃのいちげき" },
			cost: ["Fighting", "Metal"],
			effect: { ja: "相手のバトルポケモンが「プラズマ団」のポケモンなら、きぜつさせる。（「プラズマ団」のポケモンでないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567569,
				tcgplayer: 602734,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567569,
				tcgplayer: 602734,
			},
		},
	],
	rarity: "Rare",
	dexId: [612],
}

export default card
