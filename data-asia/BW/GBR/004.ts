import { Card } from "../../../interfaces"
import Set from "../GBR"

const card: Card = {
	set: Set,
	name: { ja: "ライボルト" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "たてがみから 放電している。 頭上に 雷雲を 作り 稲妻を 落として 攻撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラクライ" },

	attacks: [
		{
			name: { ja: "エネアシスト" },
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュから基本エネルギーを2枚選び、ベンチポケモン1匹につける。" },
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "30+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604866,
				cardmarket: 568961,
			},
		},
	],
	rarity: "None",
	dexId: [310],
}

export default card
