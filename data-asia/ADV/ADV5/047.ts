import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ジュペッタ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "カゲボウズ" },

	attacks: [
		{
			name: { ja: "シャドースチール" },
			damage: "10+",
			cost: ["Psychic"],
			effect: { ja: "相手のトラッシュの特殊エネルギーの枚数×20ダメージを追加する。" },
		},
		{
			name: { ja: "やみのじゅもん" },
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784054 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784054 },
		},
	],
	rarity: "Holo Rare",
	dexId: [354],
}

export default card
