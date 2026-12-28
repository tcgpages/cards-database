import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "レパルダス" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "美しい スタイルは 全身の 発達した 筋肉の おかげ。 音もたてずに 夜を 駆けぬける。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョロネコ" },

	attacks: [
		{
			name: { ja: "あまがみ" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-60」される。" },
		},
		{
			name: { ja: "マッハクロー" },
			damage: 40,
			cost: ["Darkness", "Darkness"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564014,
				tcgplayer: 603595,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564014 },
		},
	],
	rarity: "Uncommon",
	dexId: [510],
}

export default card
