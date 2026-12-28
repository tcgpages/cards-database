import { Card } from "../../../interfaces"
import Set from "../BKB"

const card: Card = {
	set: Set,
	name: { ja: "ジバコイル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],

	description: { ja: "強すぎる 磁力を だして ジバコイル同士 引き寄せあって まったく 動けなくなったりする。" },
	stage: "Stage2",
	evolveFrom: { ja: "レアコイル" },

	attacks: [
		{
			name: { ja: "ダブルアシスト" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュから基本エネルギーを2枚選び、自分のポケモン1匹につける。" },
		},
		{
			name: { ja: "ローリングアタック" },
			damage: "70+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604958,
				cardmarket: 568018,
			},
		},
	],
	rarity: "None",
	dexId: [462],
}

export default card
