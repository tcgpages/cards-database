import { Card } from "../../../interfaces"
import Set from "../BKZ"

const card: Card = {
	set: Set,
	name: { ja: "シビシラス" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "群れで 行動する ポケモン。 電気を 作る 器官を 持ち ピンチになると 発電する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スパーク" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569370 },
		},
	],
	rarity: "None",
	dexId: [602],
}

export default card
