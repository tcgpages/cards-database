import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ヒポポタス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "口を 開けて 移動しながら 砂ごと 獲物を 丸飲み。 砂は 鼻から 噴き出し 捨てる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ダブルスタンプ" },
			damage: "70+",
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568753 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [449],
}

export default card
