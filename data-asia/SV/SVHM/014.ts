import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHM"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "寶可夢交替",
		th: "สับเปลี่ยนโปเกมอน",
		id: "Tukar Pokémon"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		'zh-tw': "將自己的戰鬥寶可夢與備戰寶可夢互換。",
		th: "สลับโปเกมอนบนตำแหน่งต่อสู้ฝ่ายเรากับโปเกมอนบนเบนช์",
		id: "Tukar Pokémon Bertarung sendiri dengan Pokémon Cadangan."
	},

	trainerType: "Item",
	regulationMark: "G"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ピジョットex" },
	illustrator: "takuyoa",
	category: "Pokemon",
	hp: 280,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ピジョン" },
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "マッハサーチ" },
			effect: {
				ja: "自分の番に1回使える。自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。この番、すでに別の「マッハサーチ」を使っていたなら、この特性は使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ふきすさぶ" },
			damage: 120,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、場に出ているスタジアムをトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 752332 },
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [18],
}

export const localized = { ja }
export default card