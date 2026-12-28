import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "オーロットVMAX",
		'zh-tw': "朽木妖VMAX"
	},

	illustrator: "MUGENUP",
	category: "Pokemon",
	hp: 320,
	types: ["Grass"],
	stage: "VMAX",

	attacks: [
		{
			name: {
				ja: "ミッシングフォレスト",
				'zh-tw': "遺失的森林",
			},
			damage: "40×",
			cost: ["Grass", "Colorless"],
			effect: {
				ja: "相手のトラッシュにあるサポートの枚数×40ダメージ。",
				'zh-tw': "造成對手的棄牌區的支援者卡的張數×40點傷害。",
			},
		},
		{
			name: {
				ja: "ダイジュモク",
				'zh-tw': "極巨樹木",
			},
			damage: 180,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	evolveFrom: { ja: "オーロットV" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569420 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare VMAX",
	dexId: [709]
}

export default card