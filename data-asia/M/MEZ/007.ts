import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "ゾロアークex" },
	illustrator: "Keisuke Azuma",
	category: "Pokemon",
	hp: 270,
	types: ["Darkness"],

	description: { ja: "いっぺんに 大勢の 人を 化かす 力を 持つ。 幻の 景色を 見せて 棲み処を 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゾロア" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ライオットビート" },
			damage: "20×",
			cost: ["Darkness"],
			effect: { ja: "自分の場のポケモンの数×20ダメージ。" },
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 210,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「スラッシュダウン」が使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 709134 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [571],
}

export default card
