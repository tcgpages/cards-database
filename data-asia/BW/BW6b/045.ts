import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ドゴーム" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "大声の 衝撃波で トラックを ひっくりかえしてしまう。 足を 踏みならして パワーアップ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴニョニョ" },

	attacks: [
		{
			name: { ja: "ちょうおんぱ" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ハイパーボイス" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568492,
				tcgplayer: 601620,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568492,
				tcgplayer: 601620,
			},
		},
	],
	rarity: "Common",
	dexId: [294],
}

export default card
