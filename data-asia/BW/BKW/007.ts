import { Card } from "../../../interfaces"
import Set from "../BKW"

const card: Card = {
	set: Set,
	name: { ja: "バイバニラ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "大量の 水を 飲みこんで 体の中で 雪雲に 変える。 怒ると 猛吹雪を まきおこす。" },
	stage: "Stage2",
	evolveFrom: { ja: "バニリッチ" },

	attacks: [
		{
			name: { ja: "エネファウンテン" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "自分の手札から基本エネルギーを2枚選び、自分のポケモン1匹につける。" },
		},
		{
			name: { ja: "ふぶき" },
			damage: 70,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604976,
				cardmarket: 567999,
			},
		},
	],
	rarity: "None",
	dexId: [584],
}

export default card
