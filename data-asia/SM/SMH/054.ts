import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "グライオン" },
	illustrator: "Yoshinobu Saito",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "尻尾で 木の枝に ぶら下がり 獲物を 観察する。 すきを 見て 上空から 襲いかかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "グライガー" },

	attacks: [
		{
			name: { ja: "とどめのはり" },
			damage: 70,
			cost: ["Fighting"],
			effect: { ja: "相手のバトルポケモンにダメカンがのっていないなら、このワザは失敗。" },
		},
		{
			name: { ja: "ハサミギロチン" },
			damage: 90,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564932 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [472],
}

export default card
