import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "ギャラドスVMAX",
		'zh-tw': "暴鯉龍VMAX"
	},

	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 330,
	types: ["Water"],
	stage: "VMAX",

	attacks: [
		{
			name: {
				ja: "はかいこうせん",
				'zh-tw': "破壞光線",
			},
			damage: 120,
			cost: ["Water", "Water", "Colorless"],
			effect: {
				ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。",
				'zh-tw': "選擇1個對手的戰鬥寶可夢身上附加的能量，將其丟棄。",
			},
		},
		{
			name: {
				ja: "ダイボウクン",
				'zh-tw': "極巨暴君",
			},
			damage: 240,
			cost: ["Water", "Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "E",
	evolveFrom: { ja: "ギャラドスV" },
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569433 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare VMAX",
	dexId: [130]
}

export default card