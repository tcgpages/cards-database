import { Card } from "../../../interfaces"
import Set from "../SVOM"

const card: Card = {
	set: Set,
	name: { ja: "マリィのレパルダス" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "フォクスライと 縄張りを めぐり  争う。 音ひとつ たてずに  獲物の 背後に 忍び寄る。" },
	stage: "Stage1",
	evolveFrom: { ja: "マリィのチョロネコ" },

	attacks: [
		{
			name: { ja: "シャープクロー" },
			damage: "70+",
			cost: ["Darkness", "Darkness"],
			effect: { ja: "相手のバトルポケモンが「ポケモンex」なら、70ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812483,
				tcgplayer: 619255,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [510],
}

export default card
