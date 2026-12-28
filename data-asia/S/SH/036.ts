import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "索羅亞克"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: {
		'zh-tw': "據說當牠的棲息地快要暴露在人類面前時，牠會製造出幻影，讓人在森林裡不斷徘徊。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			'zh-tw': "雙重爪"
		},

		effect: {
			'zh-tw': "擲2次硬幣，造成正面出現的次數×40點傷害。"
		},

		damage: "40×",
		cost: ["Colorless"]
	}, {
		name: {
			'zh-tw': "暗黑爆破"
		},

		damage: 100,
		cost: ["Darkness", "Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ゾロアーク" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "人間に 棲み処を 暴かれそうに なると 幻を みせて 森を 彷徨わせ 続ける という。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゾロア" },

	attacks: [
		{
			name: { ja: "ダブルクロー" },
			damage: "40×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージ。" },
		},
		{
			name: { ja: "ナイトバースト" },
			damage: 100,
			cost: ["Darkness", "Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564220 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [571],
}

export const localized = { ja }
export default card