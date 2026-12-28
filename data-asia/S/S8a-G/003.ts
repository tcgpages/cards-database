import { Card } from "../../../interfaces"
import Set from "../S8a-G"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "つくる 電気が 強力な ピカチュウほど ほっぺの 袋は 軟らかく よく 伸びるぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じゅうでん" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から雷エネルギーを1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "エレキボール" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "/20" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594172 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [25],
}

export default card
