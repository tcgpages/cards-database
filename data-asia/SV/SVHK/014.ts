import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHK"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "寶可夢交替",
		th: "สับเปลี่ยนโปเกมอน",
		id: "Tukar Pokémon [Item]"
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
	name: { ja: "ピジョン" },
	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "広い 縄張りを 持っており  侵入する 邪魔者は  徹底的に つつかれてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポッポ" },

	attacks: [
		{
			name: { ja: "はばたく" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752265,
				tcgplayer: 588709,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [17],
}

export const localized = { ja }
export default card