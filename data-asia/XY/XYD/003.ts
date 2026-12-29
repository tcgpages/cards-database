import { Card } from "../../../interfaces"
import Set from "../XYD"

const card: Card = {
	set: Set,
	name: { ja: "ライボルト" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "たてがみから 放電している。 頭上に 雷雲を 作り 稲妻を 落として 攻撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラクライ" },

	attacks: [
		{
			name: { ja: "でんじスパーク" },
			cost: ["Lightning"],
			effect: { ja: "相手のポケモンを1匹選び、30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "かみつく" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563703,
				tcgplayer: 605191,
			},
		},
	],
	rarity: "None",
	dexId: [310],
}

export default card
