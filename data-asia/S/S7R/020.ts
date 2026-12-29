import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ギャラドスV",
		'zh-tw': "暴鯉龍V"
	},

	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: {
				ja: "いきりたつ",
				'zh-tw': "勃然大怒",
			},
			damage: "20×",
			cost: ["Water", "Water", "Colorless"],
			effect: {
				ja: "このポケモンにのっているダメカンの数×20ダメージ。",
				'zh-tw': "造成這隻寶可夢身上放置的傷害指示物的數量×20點傷害。",
			},
		},
		{
			name: {
				ja: "ヘビーストーム",
				'zh-tw': "重磅風暴",
			},
			damage: 180,
			cost: ["Water", "Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569432 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare V",
	dexId: [130]
}

export default card