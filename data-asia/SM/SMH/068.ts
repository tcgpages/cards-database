import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ドンカラス" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: { ja: "獲物を 捕るのを 失敗したり 裏切った 子分の ヤミカラスを どこまでも 追い詰め 処分する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤミカラス" },

	attacks: [
		{
			name: { ja: "スナッチターン" },
			cost: ["Darkness"],
			effect: { ja: "相手の手札からオモテを見ないで、1枚トラッシュする。このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "スピードひこう" },
			damage: 90,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564946,
				tcgplayer: 599284,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [430],
}

export default card
